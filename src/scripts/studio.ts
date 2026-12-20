// Studio: Momente vom Telefon aus teilen – ein Text, beliebig viele Fotos, ein Datum.
// Fotos werden hier auf dem Gerät verkleinert (WebP in 3 Breiten). Weil jedes Bild über ein
// Canvas neu kodiert wird, fallen EXIF-Daten inkl. GPS automatisch weg.
// Ohne Netz landet der Moment in einer Warteschlange (IndexedDB) und geht später raus.

import { fmtDate, loadIndex, thumbUrl, type Moment } from './momente';

const API = '/api/momente';
const WIDTHS = [480, 960, 1600];
const MAX_PHOTOS = 12;
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

type Prepared = { w: number; h: number; ph: string; files: { width: number; blob: Blob }[] };
type OutItem = { id: string; t: string; text: string; imgs: Prepared[]; error?: string };
type SharedItem = { id: string; files: File[]; text: string };

// ── IndexedDB (gleiche DB wie im Service Worker) ─────────────────────────────
function idb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('tf-studio', 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('shared')) db.createObjectStore('shared', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('outbox')) db.createObjectStore('outbox', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function store<T>(name: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest | void): Promise<T> {
  const db = await idb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(name, mode);
    const r = fn(tx.objectStore(name));
    tx.oncomplete = () => { db.close(); resolve((r as IDBRequest | undefined)?.result as T); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
const getAll = <T>(name: string) => store<T[]>(name, 'readonly', (s) => s.getAll());
const put = (name: string, v: unknown) => store<void>(name, 'readwrite', (s) => { s.put(v); });
const del = (name: string, id: string) => store<void>(name, 'readwrite', (s) => { s.delete(id); });

// ── Bild vorbereiten ───────────────────────────────────────────────────────────
async function toBlob(c: HTMLCanvasElement, type: string, q: number): Promise<Blob> {
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Bild konnte nicht kodiert werden'))), type, q));
}

const webpOk = document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp');

/** Foto einlesen: zuerst createImageBitmap, sonst über ein <img> (manche Formate kann nur dieser Weg) */
async function decode(file: File): Promise<{ src: CanvasImageSource; w: number; h: number }> {
  const what = `«${file.name || 'Foto'}» (${file.type || 'unbekanntes Format'}, ${(file.size / 1048576).toFixed(1)} MB)`;
  if (!file.size) throw new Error(`${what} ist leer. Liegt es nur in der Cloud? Foto zuerst aufs Telefon laden und nochmals teilen.`);
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    return { src: bmp, w: bmp.width, h: bmp.height };
  } catch (e1) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (!img.naturalWidth) throw e1;
      return { src: img, w: img.naturalWidth, h: img.naturalHeight };
    } catch {
      const heic = /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
      throw new Error(heic
        ? `${what} ist im HEIC-Format, das der Browser nicht lesen kann. In der Kamera-App das Format auf JPEG/«kompatibel» stellen, oder das Foto vorher als JPEG speichern.`
        : `${what} kann der Browser nicht lesen. Foto mit ✕ entfernen und ein anderes wählen.`);
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 0);
    }
  }
}

async function prepare(file: File): Promise<Prepared> {
  const { src: bmp, w: w0, h: h0 } = await decode(file);
  let widths = WIDTHS.filter((w) => w <= w0);
  if (!widths.length) widths = [w0 >= 480 ? 480 : 320];
  widths.sort((a, b) => b - a);
  const type = webpOk ? 'image/webp' : 'image/jpeg';
  const files: Prepared['files'] = [];
  let src: CanvasImageSource = bmp;
  let srcW = w0;
  let srcH = h0;
  for (const w of widths) {
    // Halbieren bis kurz vor die Zielbreite, dann exakt skalieren (schärfer als ein Riesensprung)
    while (srcW / 2 >= w) {
      const half = document.createElement('canvas');
      half.width = Math.round(srcW / 2);
      half.height = Math.round(srcH / 2);
      const hc = half.getContext('2d')!;
      hc.imageSmoothingQuality = 'high';
      hc.drawImage(src, 0, 0, half.width, half.height);
      src = half;
      srcW = half.width;
      srcH = half.height;
    }
    const c = document.createElement('canvas');
    c.width = w;
    c.height = Math.round((h0 * w) / w0);
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, c.width, c.height);
    files.push({ width: w, blob: await toBlob(c, type, 0.8) });
    src = c;
    srcW = c.width;
    srcH = c.height;
  }
  const p = document.createElement('canvas');
  p.width = 16;
  p.height = Math.max(1, Math.round((h0 * 16) / w0));
  p.getContext('2d')!.drawImage(src, 0, 0, p.width, p.height);
  const ph = p.toDataURL(type, 0.4);
  if ("close" in bmp) (bmp as ImageBitmap).close();
  return { w: w0, h: h0, ph, files: files.sort((a, b) => a.width - b.width) };
}

// ── Senden ─────────────────────────────────────────────────────────────────────
async function upload(item: OutItem): Promise<'ok' | 'auth' | 'retry' | 'fail'> {
  const fd = new FormData();
  fd.set('id', item.id);
  fd.set('t', item.t);
  fd.set('text', item.text);
  item.imgs.forEach((img, k) => {
    fd.set(`i${k}_w`, String(img.w));
    fd.set(`i${k}_h`, String(img.h));
    fd.set(`i${k}_ph`, img.ph);
    for (const f of img.files) fd.set(`i${k}w${f.width}`, f.blob, `${k}-${f.width}.${f.blob.type === 'image/webp' ? 'webp' : 'jpg'}`);
  });
  try {
    const r = await fetch(API, { method: 'POST', body: fd, credentials: 'same-origin' });
    if (r.ok) return 'ok';
    if (r.status === 401) return 'auth';
    if (r.status >= 500 || r.status === 429) return 'retry';
    item.error = (await r.json().catch(() => ({}))).error ?? `Fehler ${r.status}`;
    return 'fail';
  } catch {
    return 'retry';
  }
}

let flushing = false;
async function flush() {
  if (flushing) return;
  flushing = true;
  try {
    for (const item of await getAll<OutItem>('outbox')) {
      if (item.error) continue;
      const res = await upload(item);
      if (res === 'ok') await del('outbox', item.id);
      else if (res === 'auth') { showLogin(); break; }
      else if (res === 'fail') await put('outbox', item);
      else break; // kein Netz: später nochmals
    }
  } finally {
    flushing = false;
    await renderOutbox();
    await renderMine();
  }
}

// ── Datum ──────────────────────────────────────────────────────────────────────
const pad = (n: number) => String(n).padStart(2, '0');
/** Date -> Wert für <input type="date"> (Ortsdatum des Telefons) */
function toLocalInput(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Gewähltes Datum -> Zeitpunkt: heute = jetzt (Reihenfolge am selben Tag bleibt), sonst 12:00 Ortszeit.
 *  `keep`: bisheriger Zeitpunkt, falls das Datum gleich geblieben ist */
function fromLocalInput(v: string, keep?: Date): Date {
  if (keep && toLocalInput(keep) === v) return keep;
  if (v === toLocalInput(new Date())) return new Date();
  const [y, m, d] = v.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

// ── Oberfläche ─────────────────────────────────────────────────────────────────
const login = $<HTMLFormElement>('login');
const compose = $<HTMLFormElement>('compose');
const fileInput = $<HTMLInputElement>('file');
const photosEl = $('photos');
const text = $<HTMLTextAreaElement>('text');
const dateInput = $<HTMLInputElement>('date');
const sendBtn = $<HTMLButtonElement>('send');
const sendMsg = $('send-msg');
const pickLabel = $('pick-label');
let photos: File[] = [];
let currentShared: SharedItem | null = null;
let dateTouched = false;

function showLogin() {
  login.hidden = false;
  compose.hidden = true;
  $('mine-box').hidden = true;
  $<HTMLInputElement>('pw').focus();
}
function showCompose() {
  login.hidden = true;
  compose.hidden = false;
}

function resetDate() {
  dateTouched = false;
  dateInput.value = toLocalInput(new Date());
}
dateInput.addEventListener('input', () => { dateTouched = true; });

function renderPhotos() {
  for (const img of photosEl.querySelectorAll('img')) URL.revokeObjectURL(img.src);
  photosEl.replaceChildren(...photos.map((f, i) => {
    const fig = document.createElement('figure');
    const img = Object.assign(document.createElement('img'), { src: URL.createObjectURL(f), alt: '' });
    const rm = Object.assign(document.createElement('button'), { type: 'button', textContent: '✕', ariaLabel: 'Foto entfernen' });
    rm.addEventListener('click', async () => {
      photos.splice(i, 1);
      renderPhotos();
      // Alle geteilten Fotos entfernt: das Geteilte verwerfen, damit es nicht wieder auftaucht
      if (!photos.length && currentShared) {
        await del('shared', currentShared.id);
        currentShared = null;
      }
    });
    fig.append(img, rm);
    return fig;
  }));
  pickLabel.textContent = photos.length ? '＋ weitere Fotos' : '📷 Fotos wählen';
}

/** Zuletzt Geteiltes übernehmen (es gibt höchstens eins; ältere Reste werden verworfen) */
async function loadNextShared() {
  const shared = (await getAll<SharedItem>('shared')).sort((a, b) => b.id.localeCompare(a.id));
  for (const old of shared.slice(1)) await del('shared', old.id);
  currentShared = shared[0] ?? null;
  if (currentShared) {
    photos = [...(currentShared.files ?? [])].slice(0, MAX_PHOTOS);
    if (currentShared.text && !text.value) text.value = currentShared.text;
    renderPhotos();
  }
}

function newId(): string {
  const r = crypto.getRandomValues(new Uint8Array(6));
  return `${Date.now().toString(36)}-${[...r].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}

compose.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = text.value.trim();
  if (!photos.length && !msg) {
    sendMsg.textContent = 'Bitte Fotos wählen oder einen Text schreiben.';
    return;
  }
  // Datum nicht angefasst: der Moment bekommt die Zeit des Sendens
  const when = dateTouched && dateInput.value ? fromLocalInput(dateInput.value) : new Date();
  sendBtn.disabled = true;
  try {
    const item: OutItem = { id: newId(), t: when.toISOString(), text: msg, imgs: [] };
    for (const [i, f] of photos.entries()) {
      sendMsg.textContent = photos.length > 1 ? `Foto ${i + 1} von ${photos.length} wird vorbereitet …` : 'Foto wird vorbereitet …';
      item.imgs.push(await prepare(f));
    }
    sendMsg.textContent = 'Wird gesendet …';
    await put('outbox', item);
    if (currentShared) await del('shared', currentShared.id);
    const res = await upload(item);
    if (res === 'ok') {
      await del('outbox', item.id);
      sendMsg.textContent = '✓ Gesendet – ist jetzt online.';
    } else if (res === 'auth') {
      sendMsg.textContent = 'Bitte neu anmelden – der Moment ist gespeichert.';
      showLogin();
    } else if (res === 'retry') {
      sendMsg.textContent = 'Kein Netz – gespeichert, geht automatisch raus, sobald Netz da ist.';
    } else {
      sendMsg.textContent = `Nicht gesendet: ${item.error}`;
      await put('outbox', item);
    }
    text.value = '';
    photos = [];
    currentShared = null;
    renderPhotos();
    resetDate();
    await loadNextShared();
  } catch (err) {
    sendMsg.textContent = `Fehler: ${(err as Error).message}`;
  } finally {
    sendBtn.disabled = false;
    await renderOutbox();
    await renderMine();
  }
});

fileInput.addEventListener('change', () => {
  const add = [...(fileInput.files ?? [])];
  if (add.length) {
    photos = [...photos, ...add].slice(0, MAX_PHOTOS);
    renderPhotos();
    sendMsg.textContent = add.length + photos.length > MAX_PHOTOS ? `Höchstens ${MAX_PHOTOS} Fotos pro Moment.` : '';
  }
  fileInput.value = '';
});

login.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msgEl = $('login-msg');
  msgEl.textContent = '';
  try {
    const r = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: $<HTMLInputElement>('pw').value }),
    });
    if (!r.ok) {
      msgEl.textContent = (await r.json().catch(() => ({}))).error ?? 'Anmelden fehlgeschlagen';
      return;
    }
    $<HTMLInputElement>('pw').value = '';
    showCompose();
    flush();
  } catch {
    msgEl.textContent = 'Kein Netz.';
  }
});

$('logout').addEventListener('click', async () => {
  await fetch(`${API}/logout`, { method: 'POST' }).catch(() => {});
  showLogin();
});

function thumbEl(src: string | null, count: number): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'thumb';
  wrap.append(src
    ? Object.assign(document.createElement('img'), { src, alt: '', loading: 'lazy' })
    : Object.assign(document.createElement('div'), { className: 'noimg' }));
  if (count > 1) wrap.append(Object.assign(document.createElement('span'), { textContent: String(count) }));
  return wrap;
}

async function renderOutbox() {
  const items = await getAll<OutItem>('outbox');
  $('outbox-box').hidden = !items.length;
  $('outbox').replaceChildren(...items.map((it) => {
    const li = document.createElement('li');
    const first = it.imgs?.[0]?.files[0]?.blob;
    const body = document.createElement('div');
    body.innerHTML = `<time></time><p></p><div class="actions"><button type="button" class="danger">Verwerfen</button></div>`;
    body.querySelector('time')!.textContent = it.error ? `Fehler: ${it.error}` : 'wartet …';
    body.querySelector('p')!.textContent = it.text;
    body.querySelector('button')!.addEventListener('click', async () => {
      await del('outbox', it.id);
      renderOutbox();
    });
    li.append(thumbEl(first ? URL.createObjectURL(first) : null, it.imgs?.length ?? 0), body);
    return li;
  }));
}

async function renderMine() {
  if (!login.hidden) return;
  const items = await loadIndex().catch(() => [] as Moment[]);
  $('mine-box').hidden = false;
  $('mine').replaceChildren(...items.slice(0, 40).map((m) => {
    const li = document.createElement('li');
    const body = document.createElement('div');
    body.innerHTML = `<time></time><p></p><div class="actions"><button type="button" data-a="edit">Ändern</button><button type="button" data-a="del" class="danger">Löschen</button></div>`;
    body.querySelector('time')!.textContent = fmtDate(m, 'de');
    const p = body.querySelector('p')!;
    p.textContent = m.text ?? '';
    const actions = body.querySelector<HTMLElement>('.actions')!;
    const delBtn = body.querySelector<HTMLButtonElement>('[data-a=del]')!;
    let armed = false;
    delBtn.addEventListener('click', async () => {
      if (!armed) {
        armed = true;
        delBtn.textContent = 'Wirklich löschen?';
        setTimeout(() => { armed = false; delBtn.textContent = 'Löschen'; }, 4000);
        return;
      }
      const r = await fetch(`${API}/${m.id}`, { method: 'DELETE' });
      if (r.status === 401) return showLogin();
      if (r.ok) li.remove();
    });
    body.querySelector('[data-a=edit]')!.addEventListener('click', () => {
      const ta = Object.assign(document.createElement('textarea'), { rows: 3, value: m.text ?? '' });
      const dt = Object.assign(document.createElement('input'), { type: 'date', value: toLocalInput(new Date(m.t)) });
      const save = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Speichern' });
      const cancel = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Abbrechen' });
      p.replaceWith(ta);
      body.querySelector('time')!.replaceWith(dt);
      actions.replaceChildren(save, cancel);
      ta.focus();
      cancel.addEventListener('click', () => renderMine());
      save.addEventListener('click', async () => {
        const r = await fetch(`${API}/${m.id}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: ta.value, t: (dt.value ? fromLocalInput(dt.value, new Date(m.t)) : new Date(m.t)).toISOString() }),
        });
        if (r.status === 401) return showLogin();
        renderMine();
      });
    });
    li.append(thumbEl(m.imgs?.length ? thumbUrl(m) : null, m.imgs?.length ?? 0), body);
    return li;
  }));
}

function updateNet() {
  $('net').hidden = navigator.onLine;
}

async function init() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/studio/sw.js', { scope: '/studio/' }).catch(() => {});
  resetDate();
  updateNet();
  addEventListener('online', () => { updateNet(); flush(); });
  addEventListener('offline', updateNet);
  addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (!dateTouched) resetDate();
    flush();
  });

  await loadNextShared();
  if (new URLSearchParams(location.search).has('geteilt')) history.replaceState(null, '', '/studio/');

  let authed = false;
  try {
    authed = (await fetch(`${API}/session`, { cache: 'no-store' })).ok;
  } catch {
    // Offline: Erfassen geht trotzdem, gesendet wird später
    authed = true;
  }
  if (authed) {
    showCompose();
    flush();
  } else {
    showLogin();
  }
  await renderOutbox();
}

init();
