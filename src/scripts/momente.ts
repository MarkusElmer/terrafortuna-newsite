// Momente: Endlos-Scroll (neueste zuoberst) und eine Zeitleiste zum Ziehen (Monate/Jahre).
// Die ersten 20 Momente kommen bereits fertig im HTML (nginx-SSI, siehe server/momente.py).
// Das Markup hier muss zu render_item()/render_feed() in momente.py passen.

export type Moment = {
  id: string;
  t: string;
  text?: string;
  imgs?: MomentImg[];
};
export type MomentImg = { w: number; h: number; widths: number[]; ext: string; ph?: string };

const DATA = '/momente-data';
const PAGE = 20;
const TZ = 'Europe/Zurich';
const MONTHS = {
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
};
type Lang = keyof typeof MONTHS;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' })[c]!);

function parts(m: Moment) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', 
  }).formatToParts(new Date(m.t));
  const g = (t: string) => f.find((p) => p.type === t)!.value;
  return { y: Number(g('year')), mo: Number(g('month')), d: Number(g('day')) };
}

export function monthKey(m: Moment): string {
  const p = parts(m);
  return `${p.y}-${String(p.mo).padStart(2, '0')}`;
}

export function monthLabel(key: string, lang: Lang): string {
  const [y, mo] = key.split('-');
  const n = MONTHS[lang][Number(mo) - 1];
  return `${n[0].toUpperCase()}${n.slice(1)} ${y}`;
}

export function fmtDate(m: Moment, lang: Lang): string {
  const p = parts(m);
  const date = lang === 'de' ? `${p.d}. ${MONTHS.de[p.mo - 1]} ${p.y}` : `${p.d} ${MONTHS.it[p.mo - 1]} ${p.y}`;
  return date;
}

const imgBase = (m: Moment, k: number) => `${DATA}/m/${m.id}/${k}`;

export function srcset(m: Moment, k = 0): string {
  const img = m.imgs![k];
  return img.widths.map((w) => `${imgBase(m, k)}-${w}.${img.ext} ${w}w`).join(', ');
}

export function thumbUrl(m: Moment, k = 0): string {
  const img = m.imgs![k];
  return `${imgBase(m, k)}-${Math.min(...img.widths)}.${img.ext}`;
}

const altText = (m: Moment, k: number, n: number) => {
  const base = (m.text ?? '').slice(0, 120) || 'Moment';
  return esc(n === 1 ? base : `${base} (${k + 1}/${n})`);
};

function imgSizes(n: number): string {
  if (n === 1) return '(min-width: 768px) 640px, 100vw';
  if (n === 2) return '(min-width: 768px) 420px, 50vw';
  return '(min-width: 768px) 320px, 50vw';
}

function renderImages(m: Moment): string {
  const imgs = m.imgs ?? [];
  const n = imgs.length;
  if (!n) return '';
  let h = `<div class="moment-imgs" data-n="${Math.min(n, 5)}" data-gallery>`;
  imgs.forEach((img, k) => {
    const largest = Math.max(...img.widths);
    const fallback = img.widths.find((w) => w >= 960) ?? largest;
    const alt = altText(m, k, n);
    const ph = img.ph ? ` style="background:url(${img.ph}) center/cover no-repeat"` : '';
    const more = n > 4 && k === 3 ? ` data-more="+${n - 4}"` : '';
    h += `<button type="button" class="moment-img" data-zoom="${srcset(m, k)}" data-zoom-src="${imgBase(m, k)}-${largest}.${img.ext}" aria-label="${alt}"${more}>`
      + `<img src="${imgBase(m, k)}-${fallback}.${img.ext}" srcset="${srcset(m, k)}" sizes="auto, ${imgSizes(n)}" width="${img.w}" height="${img.h}" alt="${alt}" loading="lazy" decoding="async"${ph}></button>`;
  });
  return h + '</div>';
}

function renderItem(m: Moment, lang: Lang): string {
  let h = `<article class="moment" id="m-${m.id}" data-id="${m.id}" data-month="${monthKey(m)}">`;
  h += `<div class="moment-body"><time datetime="${esc(m.t)}">${esc(fmtDate(m, lang))}</time>`;
  if (m.text) h += `<p class="moment-text">${esc(m.text)}</p>`;
  h += '</div>' + renderImages(m);
  return h + '</article>';
}

export function renderTile(m: Moment, lang: Lang): string {
  let inner = '';
  if (m.imgs?.length) {
    const img = m.imgs[0];
    const ph = img.ph ? ` style="background:url(${img.ph}) center/cover no-repeat"` : '';
    inner = `<img src="${thumbUrl(m)}" srcset="${srcset(m)}" sizes="auto, (min-width: 1024px) 25vw, 50vw" alt="${altText(m, 0, 1)}" loading="lazy" decoding="async"${ph}>`;
    if (m.imgs.length > 1) inner += `<span class="moment-tile-count">+${m.imgs.length - 1}</span>`;
  }
  return `<a class="moment-tile" href="${lang === 'it' ? '/it' : ''}/momente#m-${m.id}">${inner}<span class="moment-tile-text">${esc(m.text ?? '')}</span><time datetime="${esc(m.t)}">${esc(fmtDate(m, lang))}</time></a>`;
}

/** Höhe von fixem Header + klebendem Monats-Label, darunter beginnt der freie Bereich */
function topCover(): number {
  const month = document.querySelector<HTMLElement>('.moment-month');
  return 80 + (month?.offsetHeight ?? 0);
}

/** Moment so scrollen, dass er unter Header und Monats-Label zentriert sichtbar ist */
function scrollToMoment(el: HTMLElement, center: boolean) {
  const cover = topCover();
  const r = el.getBoundingClientRect();
  const free = innerHeight - cover;
  const pad = center ? Math.max(12, (free - r.height) / 2) : 12;
  scrollTo({ top: r.top + scrollY - cover - pad, behavior: 'instant' as ScrollBehavior });
}

/** Markiert das Monats-Label, das gerade oben klebt (für die deckende Fläche im CSS) */
function watchStuckMonths(feed: HTMLElement) {
  let queued = false;
  const update = () => {
    queued = false;
    const top = parseFloat(getComputedStyle(document.documentElement).fontSize) * 5 + 1;
    for (const el of feed.querySelectorAll<HTMLElement>('.moment-month')) {
      el.classList.toggle('is-stuck', el.getBoundingClientRect().top <= top);
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}

export async function loadIndex(): Promise<Moment[]> {
  const r = await fetch(`${DATA}/index.json`, { cache: 'no-cache' });
  if (!r.ok) return [];
  return ((await r.json()).items ?? []) as Moment[];
}

// ── Startseite: Teaser füllen, falls SSI nicht lief (z.B. lokal) ───────────
export async function initTeaser(el: HTMLElement) {
  if (el.querySelector('.moment-tile')) return;
  const lang = (el.dataset.momenteLatest as Lang) ?? 'de';
  const items = await loadIndex().catch(() => []);
  el.innerHTML = items.slice(0, 4).map((m) => renderTile(m, lang)).join('');
}

// ── Momente-Seite ───────────────────────────────────────────────────────────
export async function initFeed(feed: HTMLElement) {
  const lang = (feed.dataset.lang as Lang) ?? 'de';
  const more = document.getElementById('momente-more')!;
  const empty = document.querySelector<HTMLElement>('.momente-empty')!;
  const items = await loadIndex().catch(() => [] as Moment[]);
  const byId = new Map(items.map((m, i) => [m.id, i]));

  // Was per SSI schon da ist, gilt als gerendert, sofern es zum aktuellen Index passt
  let rendered = feed.querySelectorAll('article.moment').length;
  const firstSsi = feed.querySelector<HTMLElement>('article.moment')?.dataset.id;
  if (rendered && firstSsi !== items[0]?.id) {
    feed.innerHTML = '';
    rendered = 0;
  }
  let lastMonth = (feed.querySelector('article.moment:last-of-type') as HTMLElement | null)?.dataset.month ?? '';

  if (!items.length) {
    empty.hidden = false;
    return;
  }

  function renderUpTo(n: number) {
    n = Math.min(n, items.length);
    if (n <= rendered) return;
    let h = '';
    for (let i = rendered; i < n; i++) {
      const m = items[i];
      const k = monthKey(m);
      if (k !== lastMonth) {
        h += `<h2 class="moment-month" data-month="${k}">${esc(monthLabel(k, lang))}</h2>`;
        lastMonth = k;
      }
      h += renderItem(m, lang);
    }
    feed.insertAdjacentHTML('beforeend', h);
    rendered = n;
    more.hidden = rendered >= items.length;
  }

  renderUpTo(PAGE);
  more.hidden = rendered >= items.length;
  watchStuckMonths(feed);

  // Endlos-Scroll: kurz bevor das Ende sichtbar wird, die nächsten 20 anhängen
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) renderUpTo(rendered + PAGE);
  }, { rootMargin: '1500px 0px' });
  io.observe(more);

  // Sprung von der Startseite (#m-<id>)
  const jump = () => {
    const id = location.hash.startsWith('#m-') ? location.hash.slice(3) : '';
    const idx = byId.get(id);
    if (idx === undefined) return;
    renderUpTo(idx + PAGE);
    const el = document.getElementById(`m-${id}`);
    if (!el) return;
    scrollToMoment(el, true);
    el.classList.add('moment-flash');
    setTimeout(() => el.classList.remove('moment-flash'), 1800);
  };
  jump();
  addEventListener('hashchange', jump);

  initScrubber(items, lang, renderUpTo);
}

// ── Zeitleiste ──────────────────────────────────────────────────────────────
function initScrubber(items: Moment[], lang: Lang, renderUpTo: (n: number) => void) {
  const nav = document.getElementById('momente-scrubber');
  if (!nav) return;
  const months: { key: string; first: number }[] = [];
  items.forEach((m, i) => {
    const k = monthKey(m);
    if (months[months.length - 1]?.key !== k) months.push({ key: k, first: i });
  });
  if (!months.length) return;

  const N = items.length;
  const track = nav.querySelector<HTMLElement>('.scrubber-track')!;
  const thumb = nav.querySelector<HTMLElement>('.scrubber-thumb')!;
  const bubble = nav.querySelector<HTMLElement>('.scrubber-bubble')!;

  // Markierungen: Jahre beschriftet, Monate als Punkte
  let lastYear = '';
  let lastPct = -100;
  for (const mo of months) {
    const pct = (mo.first / N) * 100;
    const year = mo.key.slice(0, 4);
    const tick = document.createElement('span');
    if (year !== lastYear && pct - lastPct > 4) {
      tick.className = 'scrubber-year';
      tick.textContent = year;
      lastPct = pct;
    } else {
      tick.className = 'scrubber-month';
    }
    lastYear = year;
    tick.style.top = `${pct}%`;
    track.append(tick);
  }
  nav.hidden = false;

  const label = (i: number) => monthLabel(monthKey(items[Math.max(0, Math.min(N - 1, i))]), lang);
  const setThumb = (frac: number) => {
    thumb.style.top = `${Math.max(0, Math.min(1, frac)) * 100}%`;
  };

  // Beim normalen Scrollen: Position des obersten sichtbaren Moments anzeigen
  let dragging = false;
  let hideTimer = 0;
  const show = () => {
    nav.classList.add('active');
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => !dragging && nav.classList.remove('active'), 1500);
  };
  const topIndex = (): number => {
    const arts = document.querySelectorAll<HTMLElement>('#momente-feed article.moment');
    let lo = 0;
    let hi = arts.length - 1;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (arts[mid].getBoundingClientRect().bottom > topCover()) {
        ans = mid;
        hi = mid - 1;
      } else lo = mid + 1;
    }
    return ans;
  };
  let ticking = false;
  addEventListener('scroll', () => {
    if (dragging || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const i = topIndex();
      setThumb(i / N);
      bubble.textContent = label(i);
      ticking = false;
      show();
    });
  }, { passive: true });

  // Ziehen: Position -> Moment -> hinscrollen (fehlende Momente werden nachgeladen)
  const go = (clientY: number) => {
    const r = track.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    const i = Math.min(N - 1, Math.floor(frac * N));
    setThumb(frac);
    bubble.textContent = label(i);
    renderUpTo(i + 10);
    const el = document.getElementById(`m-${items[i].id}`);
    if (el) scrollToMoment(el, false);
  };
  nav.addEventListener('pointerdown', (e) => {
    dragging = true;
    nav.classList.add('active', 'dragging');
    nav.setPointerCapture(e.pointerId);
    go(e.clientY);
    e.preventDefault();
  });
  nav.addEventListener('pointermove', (e) => dragging && go(e.clientY));
  const end = () => {
    dragging = false;
    nav.classList.remove('dragging');
    show();
  };
  nav.addEventListener('pointerup', end);
  nav.addEventListener('pointercancel', end);
  nav.addEventListener('mouseenter', () => nav.classList.add('active'));
  nav.addEventListener('mouseleave', () => !dragging && show());

  setThumb(0);
  bubble.textContent = label(0);
}

