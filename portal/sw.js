/* Érettségi – offline működés (service worker). A scripts/build-combined.mjs tölti ki a három helyőrzőt:
   VERSION: a kiadás azonosítója; CORE: az alkalmazás fájljai (telepítéskor mind letöltődik);
   ASSETS: képek és PDF-ek (útvonal → tartalomhash), ezek megnyitáskor vagy az „offline csomag” letöltésekor kerülnek a tárba. */
'use strict';
var VERSION = '/*__VERSION__*/';
var CORE = /*__CORE__*/[];
var ASSETS = /*__ASSETS__*/{};
var CORE_CACHE = 'erettsegi-core-' + VERSION, ASSET_CACHE = 'erettsegi-assets';
var BASE = new URL('./', self.location).href, BASEPATH = new URL(BASE).pathname;
var abs = function (p) { return new URL(p, BASE).href; };

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CORE_CACHE).then(function (c) { return c.addAll(CORE.map(function (p) { return new Request(abs(p), { cache: 'reload' }); })); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k.indexOf('erettsegi-core-') === 0 && k !== CORE_CACHE; }).map(function (k) { return caches.delete(k); }));
    /* képek, PDF-ek: ami megváltozott vagy kikerült a kiadásból, az törlődik a tárból */
    var c = await caches.open(ASSET_CACHE), meta = abs('__assets__.json'), old = {};
    try { var r = await c.match(meta); if (r) old = await r.json(); } catch (er) { old = {}; }
    var stale = Object.keys(old).filter(function (p) { return old[p] !== ASSETS[p]; });
    (await c.keys()).forEach(function (req) { var p = req.url.indexOf(BASE) === 0 ? decodeURI(req.url.slice(BASE.length)) : ''; if (p && p !== '__assets__.json' && !ASSETS[p] && stale.indexOf(p) < 0) stale.push(p); });
    await Promise.all(stale.map(function (p) { return c.delete(abs(p)); }));
    await c.put(meta, new Response(JSON.stringify(ASSETS), { headers: { 'content-type': 'application/json' } }));
    await self.clients.claim();
  })());
});

self.addEventListener('message', function (e) { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.indexOf(BASEPATH) !== 0) return;
  var path = decodeURI(url.pathname.slice(BASEPATH.length));
  if (path === '' || /\/$/.test(path)) path += 'index.html';
  if (ASSETS[path]) {
    /* kép vagy PDF: tárból, ha megvan; különben letöltés és eltevés */
    e.respondWith(caches.open(ASSET_CACHE).then(function (c) {
      return c.match(abs(path)).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.status === 200) c.put(abs(path), res.clone()); return res; });
      });
    }));
    return;
  }
  if (req.mode === 'navigate' || CORE.indexOf(path) >= 0) {
    /* az alkalmazás fájljai: mindig a telepített kiadásból (azonnal és internet nélkül is betölt); az új kiadás a háttérben érkezik */
    e.respondWith(caches.open(CORE_CACHE).then(function (c) {
      return c.match(abs(path)).then(function (hit) {
        return hit || fetch(req).catch(function () { return req.mode === 'navigate' ? c.match(abs('index.html')) : Response.error(); });
      });
    }));
  }
});
