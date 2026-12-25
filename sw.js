// Written by tools/stamp.js from tools/sw.src.js. Keeps the whole game on the device, so it starts without internet, and swaps in a new version once all of it has arrived.
const V = '135b95a2', FILES = ["style.css?v=7fcce3e4","game.js?v=dc01f980","pics.webp?v=2da3a4d5","gods.webp?v=47231997","towns.webp?v=d9129cf8","icon.png?v=bc1b7fe4","manifest.webmanifest?v=e60bb297","lilita.woff2","nunito700.woff2","nunito800.woff2","icon512.png","icon-mask.png"], CACHE = 'wrath-' + V;
self.addEventListener('install', e => e.waitUntil((async () => {
  // the page and this list have to belong together. If GitHub still hands out an older page, give up and try again later
  const page = await fetch('./', { cache: 'reload' }), text = await page.clone().text(); if (!page.ok || !text.includes(`content="${V}"`)) throw new Error('The page is older than its worker, trying again later');
  const c = await caches.open(CACHE); await Promise.all(FILES.map(async f => { const r = await caches.match(f) || await fetch(f, { cache: f.includes('?') ? 'default' : 'reload' }); if (!r.ok) throw new Error(f); await c.put(f, r); }));          // what hasn't changed isn't fetched again
  await c.put('./', page); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('wrath-') && k != CACHE) await caches.delete(k); await self.clients.claim(); for (const w of await self.clients.matchAll({ type: 'window' })) w.postMessage({ wrath: V }); })()));
const slow = ms => new Promise((_, no) => setTimeout(no, ms));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method != 'GET' || new URL(q.url).origin != location.origin) return;
  if (q.mode == 'navigate') e.respondWith((async () => { try { const r = await Promise.race([fetch(q.url, { cache: 'no-cache' }), slow(3500)]); if (r.ok) return r; } catch {} return await caches.match('./') || fetch(q); })());          // the newest page when there's internet, the kept one when there isn't
  else e.respondWith((async () => await caches.match(q) || fetch(q).catch(async x => { const r = await caches.match(q, { ignoreSearch: true }); if (r) return r; throw x; }))());
});
