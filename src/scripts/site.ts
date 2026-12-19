// Kleine Interaktionen der Seite (ersetzt React im Browser)

// ── Mobile-Menü ──────────────────────────────────────────
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.getElementById('mobile-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-icon-open]')?.classList.toggle('hidden', open);
    toggle.querySelector('[data-icon-close]')?.classList.toggle('hidden', !open);
  });
}

// ── Slideshow ────────────────────────────────────────────
for (const show of document.querySelectorAll<HTMLElement>('[data-slideshow]')) {
  const slides = [...show.querySelectorAll<HTMLElement>(':scope > [data-slide]')];
  if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
  const interval = Number(show.dataset.slideshow) || 5000;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    const cur = slides[i];
    i = (i + 1) % slides.length;
    const next = slides[i];
    // Bild des nächsten Slides vorher laden (lazy -> eager)
    next.querySelector('img')?.setAttribute('loading', 'eager');
    for (const [el, on] of [[cur, false], [next, true]] as const) {
      const layer = el.firstElementChild as HTMLElement;
      layer.classList.toggle('opacity-100', on);
      layer.classList.toggle('z-10', on);
      layer.classList.toggle('opacity-0', !on);
      layer.classList.toggle('z-0', !on);
      el.querySelector('figcaption')?.classList.toggle('hidden', !on);
    }
  }, interval);
}

// ── Lightbox (mit Blättern, wenn die Bilder zu einer Gruppe gehören) ─────────
const ICON = (d: string) => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

function openLightbox(start: HTMLElement) {
  const group = start.closest('[data-gallery]');
  const items = group ? [...group.querySelectorAll<HTMLElement>('[data-zoom]')] : [start];
  let idx = Math.max(0, items.indexOf(start));
  const multi = items.length > 1;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = `<picture><source type="image/avif" sizes="95vw"><img alt="" sizes="95vw"></picture>`
    + `<button type="button" class="lightbox-close" aria-label="Schliessen">${ICON('M18 6 6 18M6 6l12 12')}</button>`
    + (multi
      ? `<button type="button" class="lightbox-nav lightbox-prev" aria-label="Zurück">${ICON('m15 18-6-6 6-6')}</button>`
        + `<button type="button" class="lightbox-nav lightbox-next" aria-label="Weiter">${ICON('m9 18 6-6-6-6')}</button>`
        + `<span class="lightbox-count"></span>`
      : '');
  const source = box.querySelector('source')!;
  const img = box.querySelector('img')!;

  const show = (i: number) => {
    idx = (i + items.length) % items.length;
    const btn = items[idx];
    box.classList.remove('deep');
    if (btn.dataset.zoomAvif) source.srcset = btn.dataset.zoomAvif;
    else source.removeAttribute('srcset');
    img.setAttribute('sizes', '95vw');
    if (btn.dataset.zoom?.includes(' ')) img.srcset = btn.dataset.zoom;
    else img.removeAttribute('srcset');
    img.src = btn.dataset.zoomSrc ?? '';
    img.alt = btn.getAttribute('aria-label') ?? '';
    // Platzhalter: das kleine Bild aus der Seite, bis das grosse geladen ist
    const small = btn.querySelector('img');
    img.style.background = small?.currentSrc ? `url("${small.currentSrc}") center/contain no-repeat` : '';
    img.style.cursor = btn.dataset.zoomDeep !== undefined ? 'zoom-in' : 'zoom-out';
    const count = box.querySelector('.lightbox-count');
    if (count) count.textContent = `${idx + 1} / ${items.length}`;
    // Nachbarbild schon mal laden
    if (multi) {
      const next = items[(idx + 1) % items.length];
      if (next.dataset.zoomSrc) new Image().src = next.dataset.zoomSrc;
    }
  };

  img.addEventListener('click', (e) => {
    const btn = items[idx];
    if (btn.dataset.zoomDeep === undefined) return;
    e.stopPropagation();
    const on = box.classList.toggle('deep');
    img.style.cursor = on ? 'zoom-out' : 'zoom-in';
    if (on) {
      img.removeAttribute('sizes');
      img.removeAttribute('srcset');
      source.removeAttribute('srcset');
      img.src = btn.dataset.zoomSrc ?? img.src;
    }
  });

  const close = () => {
    box.removeAttribute('data-open');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => box.remove(), 200);
    items[idx].focus({ preventScroll: true });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
    else if (multi && e.key === 'ArrowRight') show(idx + 1);
    else if (multi && e.key === 'ArrowLeft') show(idx - 1);
  };
  box.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('.lightbox-prev')) return show(idx - 1);
    if (t.closest('.lightbox-next')) return show(idx + 1);
    close();
  });
  // Wischen auf dem Handy
  let x0: number | null = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null || !multi || box.classList.contains('deep')) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) {
      e.preventDefault();
      show(idx + (dx < 0 ? 1 : -1));
    }
  });

  document.addEventListener('keydown', onKey);
  document.body.append(box);
  show(idx);
  requestAnimationFrame(() => box.setAttribute('data-open', ''));
  box.querySelector<HTMLButtonElement>('.lightbox-close')!.focus();
}
document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-zoom]');
  if (btn) openLightbox(btn);
});

// ── Tabs ─────────────────────────────────────────────────
for (const tabs of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const triggers = [...tabs.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const select = (t: HTMLButtonElement) => {
    for (const x of triggers) {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.dataset.state = on ? 'active' : 'inactive';
      const panel = document.getElementById(x.getAttribute('aria-controls') ?? '');
      if (panel) {
        panel.hidden = !on;
        panel.dataset.state = x.dataset.state;
      }
    }
  };
  for (const t of triggers) {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = triggers[(triggers.indexOf(t) + d + triggers.length) % triggers.length];
      n.focus();
      select(n);
    });
  }
}

// Sprachwahl merken (für die Startseite ohne Präfix)
for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]')) {
  a.addEventListener('click', () => {
    try { localStorage.setItem('language', a.dataset.langLink!); } catch { /* egal */ }
  });
}

// ── Momente (nur laden, wo gebraucht) ────────────────────
const feed = document.getElementById('momente-feed');
const teaser = document.querySelector<HTMLElement>('[data-momente-latest]');
if (feed || teaser) {
  import('./momente').then(({ initFeed, initTeaser }) => {
    if (feed) initFeed(feed);
    if (teaser) initTeaser(teaser);
  });
}

// ── Startseite: Momente-Polaroids nach dem Anfassen neu "hinlegen" ───────
// Nach dem Hover bleibt jedes Polaroid in einer neuen, zufälligen Lage liegen.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const rand = (min: number, max: number) => min + Math.random() * (max - min);
  document.addEventListener('pointerout', (e) => {
    const tile = (e.target as HTMLElement).closest?.<HTMLElement>('.moment-tile');
    if (!tile || tile.contains(e.relatedTarget as Node | null)) return;
    const prev = parseFloat(tile.style.getPropertyValue('--r')) || 0;
    let r = rand(-3.5, 3.5);
    if (Math.abs(r - prev) < 1.2) r = r > 0 ? r - 2 : r + 2;
    tile.style.setProperty('--r', `${r.toFixed(2)}deg`);
    tile.style.setProperty('--x', `${rand(-6, 6).toFixed(1)}px`);
    tile.style.setProperty('--y', `${rand(-5, 5).toFixed(1)}px`);
  });
}

// ── Logo (Schnecke) dreht sich beim Scrollen: runter = im Uhrzeigersinn, hoch = zurück ──
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const logos = document.querySelectorAll<HTMLElement>('.logo-spin');
  if (logos.length) {
    let queued = false;
    const spin = () => {
      queued = false;
      const deg = (scrollY * 0.3) % 360;
      for (const l of logos) l.style.transform = `rotate(${deg}deg)`;
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(spin); } }, { passive: true });
    spin();
  }
}
