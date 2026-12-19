#!/usr/bin/env python3
"""Momente-Dienst für terrafortuna.ch (nur Python-Standardbibliothek).

Nimmt Momente aus der Studio-PWA entgegen (Foto in mehreren Breiten, schon auf dem
Handy verkleinert und ohne EXIF/GPS, dazu ein Text) und legt sie im Datenordner ab:

  <DATA>/index.json          alle Momente, neueste zuerst (für Endlos-Scroll und Zeitleiste)
  <DATA>/m/<id>/<breite>.<ext>  Bilddateien
  <DATA>/feed-de.html …      HTML-Fragmente, die nginx per SSI in die Seiten einbindet
  <DATA>/latest-de.html …    die neuesten Momente für die Startseite

nginx liefert <DATA> unter /momente-data/ aus; dieser Dienst bedient /api/momente/.

Umgebung:
  MOMENTE_DIR        Datenordner (Standard ./momente-data)
  MOMENTE_PASSWORD   Passwort für das Studio (Pflicht)
  MOMENTE_SECRET     Schlüssel für das Login-Cookie (Pflicht, zufällig, mind. 32 Zeichen)
  PORT               Standard 8080
  COOKIE_SECURE      "0" schaltet das Secure-Flag ab (nur für lokale Tests über http)

Lokaler Test mit fertig gebauter Seite inkl. SSI:  python3 momente.py --static ../dist
"""

import email.parser
import email.policy
import hashlib
import hmac
import html
import json
import os
import re
import secrets
import shutil
import sys
import threading
import time
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
from zoneinfo import ZoneInfo

DATA = Path(os.environ.get("MOMENTE_DIR", "momente-data")).resolve()
PASSWORD = os.environ.get("MOMENTE_PASSWORD", "")
SECRET = os.environ.get("MOMENTE_SECRET", "").encode()
PORT = int(os.environ.get("PORT", "8080"))
COOKIE_SECURE = os.environ.get("COOKIE_SECURE", "1") != "0"
PUBLIC_PREFIX = "/momente-data"
TZ = ZoneInfo("Europe/Zurich")

COOKIE = "tf_studio"
COOKIE_DAYS = 730
MAX_BODY = 40 * 1024 * 1024
MAX_IMAGES = 12
MAX_FILE = 8 * 1024 * 1024
MAX_TEXT = 4000
FEED_COUNT = 20
LATEST_COUNT = 4
ALLOWED_WIDTHS = {320, 480, 640, 960, 1280, 1600, 2048}
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]{7,63}$")

LOCK = threading.Lock()
LOGIN_FAILS: dict[str, list[float]] = {}

MONTHS = {
    "de": ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    "it": ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
}


# ── Daten ────────────────────────────────────────────────────────────────

def load_index() -> list[dict]:
    try:
        return json.loads((DATA / "index.json").read_text("utf-8"))["items"]
    except FileNotFoundError:
        return []


def write_atomic(path: Path, data: bytes) -> None:
    tmp = path.with_name(f".{path.name}.{secrets.token_hex(4)}.tmp")
    tmp.write_bytes(data)
    os.replace(tmp, path)


def save_index(items: list[dict]) -> None:
    items.sort(key=lambda m: m["t"], reverse=True)
    payload = {"updated": int(time.time()), "count": len(items), "items": items}
    write_atomic(DATA / "index.json", json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode())
    for lang in ("de", "it"):
        write_atomic(DATA / f"feed-{lang}.html", render_feed(items[:FEED_COUNT], lang).encode())
        write_atomic(DATA / f"latest-{lang}.html", render_latest(items[:LATEST_COUNT], lang).encode())


# ── HTML (muss zu src/scripts/momente.ts passen) ──────────────────────────

def local_dt(m: dict) -> datetime:
    return datetime.fromisoformat(m["t"].replace("Z", "+00:00")).astimezone(TZ)


def fmt_date(m: dict, lang: str) -> str:
    d = local_dt(m)
    if lang == "de":
        return f"{d.day}. {MONTHS['de'][d.month - 1]} {d.year}"
    return f"{d.day} {MONTHS['it'][d.month - 1]} {d.year}"


def month_key(m: dict) -> str:
    d = local_dt(m)
    return f"{d.year}-{d.month:02d}"


def month_label(key: str, lang: str) -> str:
    y, mo = key.split("-")
    name = MONTHS[lang][int(mo) - 1]
    return f"{name[0].upper()}{name[1:]} {y}"


def images(m: dict) -> list[dict]:
    return m.get("imgs") or []


def img_base(m: dict, k: int) -> str:
    return f"{PUBLIC_PREFIX}/m/{m['id']}/{k}"


def srcset(m: dict, k: int) -> str:
    img = images(m)[k]
    return ", ".join(f"{img_base(m, k)}-{w}.{img['ext']} {w}w" for w in img["widths"])


def alt_text(m: dict, k: int, n: int) -> str:
    base = m.get("text", "")[:120] or "Moment"
    return html.escape(base if n == 1 else f"{base} ({k + 1}/{n})", quote=True)


def img_sizes(n: int) -> str:
    # Breite eines Bildes in der Collage (Polaroid) bzw. im Raster (Bänder)
    if n == 1:
        return "(min-width: 768px) 640px, 100vw"
    if n == 2:
        return "(min-width: 768px) 420px, 50vw"
    return "(min-width: 768px) 320px, 50vw"


def render_images(m: dict, eager: bool) -> str:
    imgs = images(m)
    n = len(imgs)
    if not n:
        return ""
    out = [f'<div class="moment-imgs" data-n="{min(n, 5)}" data-gallery>']
    for k, img in enumerate(imgs):
        largest = max(img["widths"])
        fallback = min((w for w in img["widths"] if w >= 960), default=largest)
        alt = alt_text(m, k, n)
        ph = f' style="background:url({img["ph"]}) center/cover no-repeat"' if img.get("ph") else ""
        first = eager and k == 0
        loading = 'loading="eager" fetchpriority="high"' if first else 'loading="lazy"'
        sizes = img_sizes(n) if first else f"auto, {img_sizes(n)}"
        more = f' data-more="+{n - 4}"' if n > 4 and k == 3 else ""
        out.append(
            f'<button type="button" class="moment-img" data-zoom="{srcset(m, k)}" '
            f'data-zoom-src="{img_base(m, k)}-{largest}.{img["ext"]}" aria-label="{alt}"{more}>'
            f'<img src="{img_base(m, k)}-{fallback}.{img["ext"]}" srcset="{srcset(m, k)}" sizes="{sizes}" '
            f'width="{img["w"]}" height="{img["h"]}" alt="{alt}" {loading} decoding="async"{ph}></button>'
        )
    out.append("</div>")
    return "".join(out)


def render_item(m: dict, lang: str, eager: bool = False) -> str:
    parts = [f'<article class="moment" id="m-{m["id"]}" data-id="{m["id"]}" data-month="{month_key(m)}">']
    parts.append('<div class="moment-body">')
    parts.append(f'<time datetime="{html.escape(m["t"])}">{html.escape(fmt_date(m, lang))}</time>')
    if m.get("text"):
        parts.append(f'<p class="moment-text">{html.escape(m["text"])}</p>')
    parts.append("</div>")
    parts.append(render_images(m, eager))
    parts.append("</article>")
    return "".join(parts)


def render_feed(items: list[dict], lang: str) -> str:
    out, cur = [], None
    for i, m in enumerate(items):
        key = month_key(m)
        if key != cur:
            out.append(f'<h2 class="moment-month" data-month="{key}">{html.escape(month_label(key, lang))}</h2>')
            cur = key
        out.append(render_item(m, lang, eager=i == 0))
    return "\n".join(out)


def render_latest(items: list[dict], lang: str) -> str:
    out = []
    for m in items:
        inner = ""
        imgs = images(m)
        if imgs:
            img = imgs[0]
            ph = f' style="background:url({img["ph"]}) center/cover no-repeat"' if img.get("ph") else ""
            inner = (
                f'<img src="{img_base(m, 0)}-{min(img["widths"])}.{img["ext"]}" srcset="{srcset(m, 0)}" '
                f'sizes="auto, (min-width: 1024px) 25vw, 50vw" alt="{alt_text(m, 0, 1)}" loading="lazy" decoding="async"{ph}>'
            )
            if len(imgs) > 1:
                inner += f'<span class="moment-tile-count">+{len(imgs) - 1}</span>'
        text = html.escape(m.get("text", ""))
        out.append(
            f'<a class="moment-tile" href="{"/it" if lang == "it" else ""}/momente#m-{m["id"]}">{inner}'
            f'<span class="moment-tile-text">{text}</span>'
            f'<time datetime="{html.escape(m["t"])}">{html.escape(fmt_date(m, lang).split(",")[0])}</time></a>'
        )
    return "\n".join(out)


# ── Anmeldung ────────────────────────────────────────────────────────────

def make_token() -> str:
    exp = str(int(time.time()) + COOKIE_DAYS * 86400)
    sig = hmac.new(SECRET, exp.encode(), hashlib.sha256).hexdigest()
    return f"{exp}.{sig}"


def token_ok(tok: str) -> bool:
    try:
        exp, sig = tok.split(".", 1)
        good = hmac.new(SECRET, exp.encode(), hashlib.sha256).hexdigest()
        return hmac.compare_digest(sig, good) and int(exp) > time.time()
    except ValueError:
        return False


def too_many_fails(ip: str) -> bool:
    now = time.time()
    fails = [t for t in LOGIN_FAILS.get(ip, []) if now - t < 900]
    LOGIN_FAILS[ip] = fails
    return len(fails) >= 10


# ── HTTP ─────────────────────────────────────────────────────────────────

class Handler(SimpleHTTPRequestHandler):
    server_version = "momente"
    static_root: Path | None = None

    def log_message(self, fmt, *args):
        sys.stderr.write(f"{self.log_date_time_string()} {self.client_ip()} {fmt % args}\n")

    def client_ip(self) -> str:
        fwd = self.headers.get("X-Forwarded-For", "")
        return fwd.split(",")[0].strip() if fwd else self.client_address[0]

    def send_json(self, status: int, obj, headers: dict | None = None) -> None:
        if status >= 400 and isinstance(obj, dict) and obj.get("error"):
            sys.stderr.write(f"  -> {status}: {obj['error']}\n")
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        for k, v in (headers or {}).items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def authed(self) -> bool:
        for part in self.headers.get("Cookie", "").split(";"):
            k, _, v = part.strip().partition("=")
            if k == COOKIE and token_ok(v):
                return True
        return False

    def same_origin(self) -> bool:
        # Schutz vor fremden Seiten, die im Namen des eingeloggten Handys posten
        origin = self.headers.get("Origin")
        if not origin:
            return True
        host = self.headers.get("X-Forwarded-Host") or self.headers.get("Host", "")
        return urlsplit(origin).netloc == host

    def read_body(self) -> bytes | None:
        n = int(self.headers.get("Content-Length") or 0)
        if n > MAX_BODY:
            self.send_json(413, {"error": "zu gross"})
            return None
        return self.rfile.read(n)

    # Routen
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/momente/session":
            return self.send_json(200 if self.authed() else 401, {"ok": self.authed()})
        if path == "/api/momente/healthz":
            return self.send_json(200, {"ok": True})
        if self.static_root:
            return self.serve_static(path)
        self.send_json(404, {"error": "nicht gefunden"})

    def do_POST(self):
        path = urlsplit(self.path).path
        if not self.same_origin():
            return self.send_json(403, {"error": "fremde Herkunft"})
        if path == "/api/momente/login":
            return self.login()
        if path == "/api/momente/logout":
            return self.send_json(200, {"ok": True}, {"Set-Cookie": f"{COOKIE}=; Path=/api/momente; Max-Age=0"})
        if path == "/api/momente":
            if not self.authed():
                return self.send_json(401, {"error": "nicht angemeldet"})
            return self.create()
        m = re.fullmatch(r"/api/momente/([a-z0-9-]+)", path)
        if m:
            if not self.authed():
                return self.send_json(401, {"error": "nicht angemeldet"})
            return self.update(m.group(1))
        self.send_json(404, {"error": "nicht gefunden"})

    def do_DELETE(self):
        path = urlsplit(self.path).path
        m = re.fullmatch(r"/api/momente/([a-z0-9-]+)", path)
        if not m:
            return self.send_json(404, {"error": "nicht gefunden"})
        if not self.same_origin() or not self.authed():
            return self.send_json(401, {"error": "nicht angemeldet"})
        mid = m.group(1)
        with LOCK:
            items = load_index()
            rest = [x for x in items if x["id"] != mid]
            if len(rest) == len(items):
                return self.send_json(404, {"error": "unbekannt"})
            save_index(rest)
            shutil.rmtree(DATA / "m" / mid, ignore_errors=True)
        self.send_json(200, {"ok": True})

    def login(self):
        ip = self.client_ip()
        if too_many_fails(ip):
            return self.send_json(429, {"error": "zu viele Versuche, bitte später"})
        body = self.read_body()
        if body is None:
            return
        try:
            pw = json.loads(body or b"{}").get("password", "")
        except json.JSONDecodeError:
            pw = ""
        if not PASSWORD or not hmac.compare_digest(pw.encode(), PASSWORD.encode()):
            LOGIN_FAILS.setdefault(ip, []).append(time.time())
            time.sleep(1)
            return self.send_json(401, {"error": "falsches Passwort"})
        flags = "; HttpOnly; SameSite=Strict" + ("; Secure" if COOKIE_SECURE else "")
        cookie = f"{COOKIE}={make_token()}; Path=/api/momente; Max-Age={COOKIE_DAYS * 86400}{flags}"
        self.send_json(200, {"ok": True}, {"Set-Cookie": cookie})

    def create(self):
        ctype = self.headers.get("Content-Type", "")
        if not ctype.startswith("multipart/form-data"):
            return self.send_json(400, {"error": "multipart erwartet"})
        body = self.read_body()
        if body is None:
            return
        msg = email.parser.BytesParser(policy=email.policy.HTTP).parsebytes(
            f"Content-Type: {ctype}\r\nMIME-Version: 1.0\r\n\r\n".encode() + body
        )
        fields: dict[str, str] = {}
        files: dict[str, tuple[str, bytes]] = {}
        for part in msg.iter_parts():
            name = part.get_param("name", header="content-disposition")
            if not name:
                continue
            if part.get_filename() is not None:
                files[name] = (part.get_content_type(), part.get_payload(decode=True) or b"")
            else:
                fields[name] = (part.get_payload(decode=True) or b"").decode("utf-8", "replace")

        mid = fields.get("id", "")
        if not ID_RE.match(mid):
            return self.send_json(400, {"error": "ungültige id"})
        text = fields.get("text", "").strip()[:MAX_TEXT]
        try:
            t = datetime.fromisoformat(fields.get("t", "").replace("Z", "+00:00")).astimezone(timezone.utc)
        except ValueError:
            t = datetime.now(timezone.utc)
        if t.timestamp() > time.time() + 300:
            t = datetime.now(timezone.utc)

        # Dateien heissen i<k>w<breite>, Masse/Platzhalter i<k>_w, i<k>_h, i<k>_ph
        per_img: dict[int, list[tuple[int, bytes]]] = {}
        ext = None
        for name, (_ctype, data) in files.items():
            mw = re.fullmatch(r"i(\d{1,2})w(\d+)", name)
            if not mw or int(mw.group(2)) not in ALLOWED_WIDTHS or int(mw.group(1)) >= MAX_IMAGES:
                continue
            if len(data) > MAX_FILE:
                return self.send_json(413, {"error": "Bild zu gross"})
            if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
                e = "webp"
            elif data[:3] == b"\xff\xd8\xff":
                e = "jpg"
            else:
                return self.send_json(415, {"error": "nur WebP oder JPEG"})
            if ext and e != ext:
                return self.send_json(400, {"error": "gemischte Formate"})
            ext = e
            per_img.setdefault(int(mw.group(1)), []).append((int(mw.group(2)), data))

        if not per_img and not text:
            return self.send_json(400, {"error": "leerer Moment"})

        imgs_meta = []
        for k in sorted(per_img):
            try:
                w = int(fields[f"i{k}_w"])
                h = int(fields[f"i{k}_h"])
            except (KeyError, ValueError):
                return self.send_json(400, {"error": f"Bildmasse fehlen (Bild {k + 1})"})
            ph = fields.get(f"i{k}_ph", "")
            if not re.fullmatch(r"data:image/(webp|jpeg);base64,[A-Za-z0-9+/=]{1,4000}", ph):
                ph = ""
            imgs_meta.append((k, w, h, ph))

        with LOCK:
            items = load_index()
            if any(x["id"] == mid for x in items):
                # Gleicher Moment nochmals gesendet (Warteschlange): einfach bestätigen
                return self.send_json(200, {"ok": True, "id": mid, "duplicate": True})
            imgs = []
            if per_img:
                folder = DATA / "m" / mid
                folder.mkdir(parents=True, exist_ok=True)
                for pos, (k, w, h, ph) in enumerate(imgs_meta):
                    for width, data in per_img[k]:
                        write_atomic(folder / f"{pos}-{width}.{ext}", data)
                    img = {"w": w, "h": h, "widths": sorted(x for x, _ in per_img[k]), "ext": ext}
                    if ph:
                        img["ph"] = ph
                    imgs.append(img)
            entry = {"id": mid, "t": t.strftime("%Y-%m-%dT%H:%M:%SZ"), "text": text}
            if imgs:
                entry["imgs"] = imgs
            items.append(entry)
            save_index(items)
        self.send_json(201, {"ok": True, "id": mid})

    def update(self, mid: str):
        body = self.read_body()
        if body is None:
            return
        try:
            data = json.loads(body or b"{}")
        except json.JSONDecodeError:
            return self.send_json(400, {"error": "JSON erwartet"})
        with LOCK:
            items = load_index()
            for x in items:
                if x["id"] == mid:
                    if "text" in data:
                        x["text"] = str(data["text"]).strip()[:MAX_TEXT]
                    if "t" in data:
                        try:
                            t = datetime.fromisoformat(str(data["t"]).replace("Z", "+00:00")).astimezone(timezone.utc)
                        except ValueError:
                            return self.send_json(400, {"error": "ungültiges Datum"})
                        x["t"] = t.strftime("%Y-%m-%dT%H:%M:%SZ")
                    save_index(items)
                    return self.send_json(200, {"ok": True})
        self.send_json(404, {"error": "unbekannt"})

    # Nur für lokale Tests: gebaute Seite ausliefern, SSI-Includes auflösen
    def serve_static(self, path: str):
        root = self.static_root
        if path.startswith(PUBLIC_PREFIX + "/"):
            file = DATA / unquote(path[len(PUBLIC_PREFIX) + 1:])
        else:
            file = root / unquote(path.lstrip("/"))
            if file.is_dir():
                file = file / "index.html"
            fallback = os.environ.get("STATIC_FALLBACK")
            if not file.exists() and fallback:
                # Lokal: noch nicht optimierte Bilder direkt aus den Originalen
                file = Path(fallback).resolve() / unquote(path.lstrip("/"))
                root = file.parent if file.is_file() else root
        file = file.resolve()
        if not (str(file).startswith(str(root.resolve())) or str(file).startswith(str(DATA))) or not file.is_file():
            nf = root / "404.html"
            body = nf.read_bytes() if nf.exists() else b"404"
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(body)
            return
        data = file.read_bytes()
        ctype = self.guess_type(str(file))
        if file.suffix == ".html":
            def inc(mm):
                p = mm.group(1).decode()
                target = DATA / p[len(PUBLIC_PREFIX) + 1:] if p.startswith(PUBLIC_PREFIX) else root / p.lstrip("/")
                return target.read_bytes() if target.is_file() else b""
            data = re.sub(rb'<!--#\s*include\s+virtual="([^"]+)"\s*-->', inc, data)
            ctype = "text/html; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)


def main():
    if not PASSWORD or len(SECRET) < 32:
        sys.exit("MOMENTE_PASSWORD und MOMENTE_SECRET (mind. 32 Zeichen) setzen")
    (DATA / "m").mkdir(parents=True, exist_ok=True)
    # Fragmente bei jedem Start neu erzeugen (Darstellung kann sich mit einem Release ändern)
    save_index(load_index())
    if "--static" in sys.argv:
        Handler.static_root = Path(sys.argv[sys.argv.index("--static") + 1]).resolve()
    srv = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    print(f"momente: Port {PORT}, Daten {DATA}", flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()
