/* Érettségi – offline működés (service worker). A scripts/build-combined.mjs tölti ki a helyőrzőket:
   VERSION: a kiadás azonosítója;
   PORTAL: a közös oldal fájljai (kezdőoldal, közös modul, ikonok) – telepítéskor mind letöltődik;
   APPS: tantárgy → a tantárgy saját fájljai (lap, adatdarabok, betűk, szkriptek) – csak akkor töltődnek le,
         ha a tantárgyat megnyitották (a lap {warm: 'tori'} üzenetet küld), vagy a kezdőoldalon letöltötték;
   FILES: útvonal → tartalomhash (PORTAL + APPS); új kiadásnál csak a megváltozott fájlok jönnek újra, és csak a használt tantárgyakból;
   ASSETS: képek és PDF-ek (útvonal → tartalomhash), ezek megnyitáskor vagy az „offline csomag” letöltésekor kerülnek a tárba. */
'use strict';
var VERSION = '/*__VERSION__*/';
var PORTAL = /*__PORTAL__*/[];
var APPS = /*__APPS__*/{};
var FILES = /*__FILES__*/{};
var ASSETS = /*__ASSETS__*/{};
var FILE_CACHE = 'erettsegi-files-' + VERSION, ASSET_CACHE = 'erettsegi-assets', META_CACHE = 'erettsegi-meta';
var BASE = new URL('./', self.location).href, BASEPATH = new URL(BASE).pathname;
var abs = function (p) { return new URL(p, BASE).href; };
var json = function (o) { return new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } }); };

/* melyik tantárgyakat használja ez az eszköz (ezek frissülnek kiadáskor) */
function getWarm() {
  return caches.open(META_CACHE).then(function (c) { return c.match(abs('__warm__.json')); })
    .then(function (r) { return r ? r.json() : []; }).then(function (a) { return Array.isArray(a) ? a.filter(function (s) { return APPS[s]; }) : []; }).catch(function () { return []; });
}
function addWarm(s) {
  return getWarm().then(function (a) { if (a.indexOf(s) < 0) a.push(s); return caches.open(META_CACHE).then(function (c) { return c.put(abs('__warm__.json'), json(a)); }); });
}
/* az előző kiadás tára: ami azóta nem változott, onnan másolódik (nincs újra letöltés) */
async function prevCache() {
  var keys = (await caches.keys()).filter(function (k) { return k.indexOf('erettsegi-files-') === 0 && k !== FILE_CACHE; });
  for (var i = keys.length - 1; i >= 0; i--) {
    var c = await caches.open(keys[i]), r = await c.match(abs('__files__.json'));
    if (r) { try { return { cache: c, files: await r.json() }; } catch (e) {} }
  }
  return null;
}
/* fájlok a kiadás tárába: ami már bent van, marad; ami az előzőben változatlan, átmásolódik; a többi letöltődik */
async function fill(paths, strict) {
  var c = await caches.open(FILE_CACHE), prev = await prevCache(), q = paths.slice(), fails = 0;
  await c.put(abs('__files__.json'), json(FILES));
  async function one(p) {
    var u = abs(p);
    if (await c.match(u)) return;
    if (prev && prev.files[p] === FILES[p]) { var hit = await prev.cache.match(u); if (hit) { await c.put(u, hit); return; } }
    /* időkorlát: egy elakadt kérés ne állítsa meg a többit (utána a második kör még egyszer megpróbálja) */
    var ac = typeof AbortController === 'function' ? new AbortController() : null, tm = ac ? setTimeout(function () { ac.abort(); }, 30000) : 0;
    try {
      var res = await fetch(new Request(u, { cache: 'reload', credentials: 'same-origin', signal: ac ? ac.signal : undefined }));
      if (res.status !== 200) throw new Error(p + ': HTTP ' + res.status);
      await c.put(u, res);
    } finally { clearTimeout(tm); }
  }
  var again = [];
  async function worker() { var p; while ((p = q.shift())) { try { await one(p); } catch (e) { if (strict) throw e; again.push(p); } } }
  await Promise.all([worker(), worker(), worker(), worker()]);
  /* ami elsőre nem sikerült (pl. megszakadt kapcsolat), még egyszer, egyenként */
  for (var i = 0; i < again.length; i++) { try { await one(again[i]); } catch (e) { fails++; } }
  return fails;
}
async function status() {
  var c = await caches.open(FILE_CACHE), got = {};
  (await c.keys()).forEach(function (r) { got[r.url] = 1; });
  var apps = {};
  Object.keys(APPS).forEach(function (s) { apps[s] = { have: APPS[s].filter(function (p) { return got[abs(p)]; }).length, total: APPS[s].length }; });
  return { version: VERSION, warm: await getWarm(), apps: apps, portal: PORTAL.every(function (p) { return got[abs(p)]; }) };
}

self.addEventListener('install', function (e) {
  e.waitUntil(getWarm().then(function (warm) {
    var want = PORTAL.slice();
    warm.forEach(function (s) { APPS[s].forEach(function (p) { if (want.indexOf(p) < 0) want.push(p); }); });
    return fill(want, true);
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    /* régi kiadások tára (és a korábbi, mindent előtöltő változat tára) */
    await Promise.all(keys.filter(function (k) { return (k.indexOf('erettsegi-files-') === 0 && k !== FILE_CACHE) || k.indexOf('erettsegi-core-') === 0; }).map(function (k) { return caches.delete(k); }));
    /* képek, PDF-ek: ami megváltozott vagy kikerült a kiadásból, az törlődik a tárból */
    var c = await caches.open(ASSET_CACHE), meta = abs('__assets__.json'), old = {};
    try { var r = await c.match(meta); if (r) old = await r.json(); } catch (er) { old = {}; }
    var stale = Object.keys(old).filter(function (p) { return old[p] !== ASSETS[p]; });
    (await c.keys()).forEach(function (req) { var p = req.url.indexOf(BASE) === 0 ? decodeURI(req.url.slice(BASE.length)) : ''; if (p && p !== '__assets__.json' && !ASSETS[p] && stale.indexOf(p) < 0) stale.push(p); });
    await Promise.all(stale.map(function (p) { return c.delete(abs(p)); }));
    await c.put(meta, json(ASSETS));
    await self.clients.claim();
  })());
});

self.addEventListener('message', function (e) {
  var d = e.data, port = e.ports && e.ports[0];
  var reply = function (o) { if (port) port.postMessage(o); };
  if (d === 'skipWaiting') { self.skipWaiting(); return; }
  if (!d || typeof d !== 'object') return;
  if (d.warm && APPS[d.warm]) {
    /* a tantárgy megnyitva (vagy a kezdőoldalon letöltve): a teljes tantárgy internet nélkül is elérhető lesz */
    e.waitUntil(addWarm(d.warm).then(function () { return fill(APPS[d.warm], false); })
      .then(function (fails) { return status().then(function (st) { st.fails = fails; reply(st); }); }, function (err) { reply({ error: String(err && err.message || err) }); }));
  } else if (d.status) {
    e.waitUntil(status().then(reply, function () { reply({ error: 'status' }); }));
  }
});

var PAGE_NAMES = { 'magyar/index.html': 'A magyar tantárgy', 'tori/index.html': 'A történelem tantárgy', 'matek/index.html': 'A matek tantárgy', 'ismetles.html': 'Az Ismétlés oldal' };
function offlinePage(path) {
  var what = PAGE_NAMES[path] || 'Ez az oldal';
  var html = '<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nincs internet – Érettségi</title>' +
    '<style>:root{color-scheme:light dark}body{margin:0;font:18px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;background:#f4f7f7;color:#12282c}main{max-width:34rem;margin:0 auto;padding:12vh 20px 40px}h1{font-size:2rem;font-weight:400;line-height:1.2;margin:0 0 .6em}p{margin:0 0 1em;color:#3c5358}a{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:99px;background:#12282c;color:#fff;text-decoration:none;font-weight:500;margin:4px 8px 0 0}a.s{background:transparent;color:#12282c;border:1px solid #7d9196}@media (prefers-color-scheme:dark){body{background:#10171a;color:#eef2f2}p{color:#c5cecf}a{background:#eef2f2;color:#10171a}a.s{background:transparent;color:#eef2f2;border-color:#5d7076}}</style></head>' +
    '<body><main><h1>Nincs internetkapcsolat</h1><p>' + what + ' még nincs letöltve erre az eszközre, ezért internet nélkül nem nyílik meg.</p><p>Ha újra lesz net, nyisd meg egyszer: utána internet nélkül is működik. A kezdőoldalon a „Telepítés és offline” résznél az egész tantárgyat előre letöltheted.</p>' +
    '<p><a href="' + BASE + '">Kezdőoldal</a><a class="s" href="' + BASE + encodeURI(path) + '">Újrapróbálom</a></p></main></body></html>';
  return new Response(html, { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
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
        return hit || fetch(req).then(function (res) { if (res.status === 200) c.put(abs(path), res.clone()); return res; })
          /* internet nélkül a nagy leckekép helyett a letöltött kisebb jelenik meg */
          .catch(function (er) { return c.match(abs(path.replace(/-1600\.webp$/, '-800.webp'))).then(function (small) { if (small) return small; throw er; }); });
      });
    }));
    return;
  }
  if (req.mode === 'navigate' || FILES[path]) {
    /* az alkalmazás fájljai: a telepített kiadásból (azonnal és internet nélkül is betölt); ami még nincs a tárban, letöltődik és eltevődik */
    e.respondWith(caches.open(FILE_CACHE).then(function (c) {
      return c.match(abs(path)).then(function (hit) {
        return hit || fetch(req).then(function (res) {
          if (res.status === 200 && FILES[path] && !res.redirected) c.put(abs(path), res.clone());
          return res;
        }).catch(function () {
          if (req.mode !== 'navigate') return Response.error();
          /* ismert, de még le nem töltött oldal (pl. egy még meg nem nyitott tantárgy vagy az Ismétlés): ne a kezdőoldal jelenjen meg szó nélkül */
          if (path !== 'index.html') return FILES[path + '/index.html'] ? Response.redirect(abs(path + '/'), 302) : offlinePage(path);
          return c.match(abs('index.html')).then(function (r) { return r || Response.error(); });
        });
      });
    }));
  }
});
