// Service Worker des Studios (Scope /studio/)
// 1. Nimmt geteilte Fotos aus dem Android-Teilen-Menü an (Web Share Target, POST /studio/share),
//    legt sie in IndexedDB ab und öffnet die Erfassungsseite.
// 2. Hält die Studio-Seite offline verfügbar (Netz zuerst, sonst Cache).

const CACHE = 'tf-studio-v3';
const DB = 'tf-studio';

function idb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('shared')) db.createObjectStore('shared', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('outbox')) db.createObjectStore('outbox', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Neues Teilen ersetzt, was vom letzten Teilen noch ungesendet herumliegt */
async function storeShared(item) {
  const db = await idb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('shared', 'readwrite');
    const store = tx.objectStore('shared');
    store.clear();
    store.put(item);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

async function handleShare(request) {
  try {
    const form = await request.formData();
    const files = form.getAll('media').filter((f) => f && typeof f !== 'string' && f.size > 0);
    const text = [form.get('title'), form.get('text')].filter((x) => typeof x === 'string' && x.trim()).join('\n');
    // Alles, was zusammen geteilt wird, wird ein Moment (ein Text, mehrere Fotos)
    await storeShared({ id: String(Date.now()), files, text });
  } catch (e) {
    // Trotzdem zur Seite weiterleiten, dort sieht man, dass nichts angekommen ist
  }
  return Response.redirect('/studio/?geteilt=1', 303);
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  if (event.request.method === 'POST' && url.pathname === '/studio/share') {
    event.respondWith(handleShare(event.request));
    return;
  }
  if (event.request.method !== 'GET' || url.pathname.startsWith('/api/') || url.pathname.startsWith('/momente-data/')) return;

  // Studio-Seite und ihre Dateien: Netz zuerst, bei Funkloch aus dem Cache
  if (url.pathname.startsWith('/studio/') || url.pathname.startsWith('/_astro/')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(event.request);
        if (res.ok) cache.put(event.request, res.clone());
        return res;
      } catch {
        const hit = await cache.match(event.request, { ignoreSearch: url.pathname === '/studio/' });
        return hit ?? Response.error();
      }
    })());
  }
});
