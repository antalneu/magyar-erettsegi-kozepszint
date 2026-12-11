/* Telepíthető app: a service worker regisztrálása és az „új változat” értesítés. A közös oldal mindhárom lapjába beágyazva (build-combined.mjs). */
(function () {
  'use strict';
  var root = window.__PWA_ROOT__ || './';
  var portal = root === './';
  window.__PWA = { prompt: null, reg: null };
  if (portal) window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.__PWA.prompt = e; document.dispatchEvent(new CustomEvent('pwa:change')); });
  window.addEventListener('appinstalled', function () { window.__PWA.prompt = null; document.dispatchEvent(new CustomEvent('pwa:change', { detail: 'installed' })); });
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) { window.__PWA.err = true; return; }
  var wantReload = false;
  function toast(w) {
    if (document.getElementById('pwa-upd')) return;
    var d = document.createElement('div');
    d.id = 'pwa-upd'; d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(' + (portal ? 20 : 76) + 'px + env(safe-area-inset-bottom));z-index:9999;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 24px);padding:8px 8px 8px 16px;border-radius:14px;background:#161615;color:#f4f2ee;font:500 14px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 12px 40px -12px rgba(0,0,0,.55)';
    d.innerHTML = '<span>Új változat érhető el.</span><button type="button" style="min-height:44px;padding:0 16px;border:0;border-radius:10px;background:#fc4c02;color:#fff;font:600 14px system-ui,-apple-system,sans-serif;cursor:pointer">Frissítés</button><button type="button" aria-label="Később" style="min-width:44px;min-height:44px;border:0;background:transparent;color:#bbb;font:20px/1 system-ui,sans-serif;cursor:pointer">×</button>';
    var bs = d.querySelectorAll('button');
    bs[0].onclick = function () { wantReload = true; bs[0].disabled = true; bs[0].textContent = 'Frissítés…'; w.postMessage('skipWaiting'); };
    bs[1].onclick = function () { d.remove(); };
    document.body.appendChild(d);
  }
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (wantReload) { wantReload = false; location.reload(); } });
  window.addEventListener('load', function () {
    navigator.serviceWorker.register(root + 'sw.js', { scope: root }).then(function (reg) {
      window.__PWA.reg = reg; document.dispatchEvent(new CustomEvent('pwa:change'));
      /* tantárgyi lap: a service worker ennek a tantárgynak a fájljait teszi el (a többit nem tölti le); a közös Ismétlés a saját csoportját */
      var subj = !portal ? (location.pathname.match(/\/(magyar|tori|matek)\/(index\.html)?$/) || [])[1] : /\/ismetles\.html$/.test(location.pathname) ? 'review' : '';
      if (subj) navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ warm: subj }); }).catch(function () {});
      if (reg.waiting && navigator.serviceWorker.controller) toast(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var w = reg.installing; if (!w) return;
        w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) toast(w); if (w.state === 'activated') document.dispatchEvent(new CustomEvent('pwa:change')); });
      });
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
    }).catch(function () { /* pl. beágyazott előnézetben nem érhető el: az oldal így is működik */ window.__PWA.err = true; document.dispatchEvent(new CustomEvent('pwa:change')); });
  });
})();
