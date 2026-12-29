// Written by tools/stamp.js from tools/sw.src.js. Keeps the whole game on the device. The game always starts from there, so it never needs internet to open,
// and it's always one complete version: the page and its files are never mixed. A new version is fetched on the side and takes over once every file of it has arrived.
const V = '7ec2dc3b', FILES = ["style.css?v=ac45847b","game.js?v=eb09d7e1","pics.webp?v=b5c89ecc","pics2.webp?v=a233806b","gods.webp?v=5bbcb74c","towns.webp?v=7036091f","isles.webp?v=1035641e","icon.png?v=bc1b7fe4","manifest.webmanifest?v=e60bb297","lilita.woff2","nunito700.woff2","nunito800.woff2","icon512.png","icon-mask.png"], CACHE = 'wrath-' + V;
const tell = async m => { for (const w of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) w.postMessage(m); };
// game.js?v=1a2b3c4d: the last part is a fingerprint of the file, so a file that's cut short or out of date is noticed
async function good(f, r) { const v = /\?v=(\w+)$/.exec(f); if (!r.ok || !v) return r.ok; const h = await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer()); return [...new Uint8Array(h)].slice(0, 4).map(b => b.toString(16).padStart(2, '0')).join('') == v[1]; }
async function bring(f) {
  const kept = await caches.match(f); if (kept && f.includes('?')) return kept;          // what hasn't changed isn't fetched again
  for (const how of ['default', 'reload', 'reload']) { try { const r = await fetch(f, { cache: f.includes('?') ? how : 'reload' }); if (await good(f, r)) return r; } catch {} await new Promise(z => setTimeout(z, 1500)); }
  if (kept) return kept; throw new Error(f + ' did not arrive');
}
self.addEventListener('install', e => e.waitUntil((async () => {
  // the page and this list have to belong together. If GitHub still hands out an older page, give up and try again later
  const page = await fetch('./', { cache: 'reload' }), text = await page.clone().text(); if (!page.ok || !text.includes(`content="${V}"`)) throw new Error('The page is older than its worker, trying again later');
  const c = await caches.open(CACHE); let n = 0; await Promise.all(FILES.map(async f => { await c.put(f, await bring(f)); tell({ keeping: V, n: ++n, of: FILES.length }); }));
  await c.put('./', new Response(text, { headers: { 'content-type': 'text/html; charset=utf-8' } })); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k.startsWith('wrath-') && k != CACHE); for (const k of old.slice(0, -1)) await caches.delete(k);          // the version before this one stays: a run that's still open may need its pictures
  await self.clients.claim(); await tell({ wrath: V });
})()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method != 'GET' || new URL(q.url).origin != location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE); if (q.mode == 'navigate') return await c.match('./') || fetch(q);
    return await c.match(q, { ignoreVary: true }) || await caches.match(q, { ignoreVary: true }) || fetch(q).catch(async x => { const r = await c.match(q, { ignoreSearch: true, ignoreVary: true }); if (r) return r; throw x; });
  })());
});
