/* ERS.pdf – függőség nélküli PDF-író a közös Ismétlés feladatsor-letöltéséhez.
   Minden oldal egy A4-es canvasra rajzolódik (fejléc, forrássor, a hivatalos feladatlapról kivágott kép), és JPEG-képként
   (DCTDecode) kerül a PDF-be. A szöveg ezért nem jelölhető ki – ezt a felület is jelzi. Kattintható linkek és könyvjelzők
   viszont vannak: ezek a képre helyezett PDF-hivatkozások (/Annots), illetve a dokumentum vázlata (/Outlines).
   Használat:
     var doc = ERS.pdf.create({ title: '…', lang: 'hu-HU' });
     doc.page(function (ctx, W, H) { … rajzolás pontban (1 pt = 1/72 hüvelyk), A4: 595.28 × 841.89 … },
              { links: [{ x, y, w, h, uri: 'https://…' }, { x, y, w, h, page: 3, top: 120 }] });   // bal felső sarokból mérve, pontban
     doc.outline([{ title: '…', page: 1, top: 0, kids: [ … ] }]);                                    // könyvjelzők (oldal: 1-től)
     doc.blob() → Blob (application/pdf); doc.bytes() → Uint8Array
   Csak a közös Ismétlés oldal tölti be, a „PDF letöltése” gombra (a scripts/build-combined.mjs hash-es néven másolja: shared/ers-pdf.<hash>.js). */
(function (root) {
  'use strict';
  var A4 = { w: 595.28, h: 841.89 };
  var SCALE = 2;          // 144 dpi: a feladatképek (200 dpi-s kivágások) jól olvashatók, a fájl mérete kezelhető marad
  var QUALITY = 0.84;

  function ascii(s) { var a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 0xff; return a; }
  /* szöveges PDF-érték (pl. cím) UTF-16BE hexában, hogy az ékezetes betűk is megmaradjanak */
  function textString(s) {
    var h = 'FEFF';
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h += ('000' + c.toString(16).toUpperCase()).slice(-4); }
    return '<' + h + '>';
  }
  function dataUrlBytes(url) {
    var b64 = url.slice(url.indexOf(',') + 1), bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  /* PDF literális karakterlánc csak ASCII-ból (URI): a zárójelet és a visszaperjelet escape-eljük */
  function literal(s) { return '(' + String(s).replace(/[^\x20-\x7e]/g, function (c) { try { return encodeURIComponent(c); } catch (e) { return ''; } }).replace(/[\\()]/g, '\\$&') + ')'; }
  var num = function (v) { return (Math.round(v * 100) / 100).toString(); };
  function pdfDate(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'D:' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
  }

  function create(opts) {
    opts = opts || {};
    var pages = [];   // { jpg: Uint8Array, w, h, links } – a canvas mérete képpontban
    var outline = [];
    var canvas = root.document.createElement('canvas');
    canvas.width = Math.round(A4.w * SCALE); canvas.height = Math.round(A4.h * SCALE);
    var ctx = canvas.getContext('2d');
    var doc = {
      W: A4.w, H: A4.h,
      /* egy oldal: a rajzoló függvény pontban dolgozik; fehér háttérre */
      page: function (draw, po) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
        ctx.fillStyle = '#000000'; ctx.textBaseline = 'alphabetic';
        draw(ctx, A4.w, A4.h);
        var url = canvas.toDataURL('image/jpeg', QUALITY);
        if (url.indexOf('data:image/jpeg') !== 0) throw new Error('A böngésző nem tud JPEG-et készíteni');
        pages.push({ jpg: dataUrlBytes(url), w: canvas.width, h: canvas.height, links: (po && po.links) || [] });
        return pages.length;
      },
      outline: function (items) { outline = items || []; },
      count: function () { return pages.length; },
      bytes: function () { return build(pages, opts, outline); },
      blob: function () { return new Blob([build(pages, opts, outline)], { type: 'application/pdf' }); }
    };
    return doc;
  }

  /* a PDF felépítése: katalógus, oldalfa, oldalanként oldal + tartalom + kép (+ linkek), könyvjelzők, információs szótár, xref */
  function build(pages, opts, outline) {
    if (!pages.length) throw new Error('Üres PDF');
    outline = outline || [];
    var parts = [], offsets = [], pos = 0, next = 3;
    var push = function (x) { var b = typeof x === 'string' ? ascii(x) : x; parts.push(b); pos += b.length; };
    var obj = function (id, body) { offsets[id] = pos; push(id + ' 0 obj\n'); body(); push('\nendobj\n'); };
    /* azonosítók kiosztása előre: oldalanként oldal, tartalom, kép, majd a linkek */
    var ids = pages.map(function (p) { var o = { pid: next, cid: next + 1, iid: next + 2, links: [] }; next += 3; p.links.forEach(function () { o.links.push(next++); }); return o; });
    var outRoot = 0, flat = [], rootKids = [];
    if (outline.length) {
      outRoot = next++;
      (function walk(list, parent) {
        list.forEach(function (it) { var e = { it: it, id: next++, parent: parent, kids: [] }; flat.push(e); parent.kids.push(e); walk(it.kids || [], e); });
      })(outline, { id: outRoot, kids: rootKids });
    }
    var info = next, n = info;
    var clampPage = function (pg) { return Math.max(1, Math.min(pages.length, pg | 0)); };
    var dest = function (pg, top) { return '[' + ids[clampPage(pg) - 1].pid + ' 0 R /XYZ 0 ' + num(A4.h - Math.max(0, top || 0)) + ' null]'; };
    push('%PDF-1.4\n'); push(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
    obj(1, function () { push('<< /Type /Catalog /Pages 2 0 R' + (outRoot ? ' /Outlines ' + outRoot + ' 0 R /PageMode /UseOutlines' : '') + (opts.lang ? ' /Lang ' + textString(opts.lang) : '') + ' >>'); });
    obj(2, function () { push('<< /Type /Pages /Count ' + pages.length + ' /Kids [' + ids.map(function (o) { return o.pid + ' 0 R'; }).join(' ') + '] >>'); });
    pages.forEach(function (p, i) {
      var o = ids[i];
      var content = 'q ' + A4.w.toFixed(2) + ' 0 0 ' + A4.h.toFixed(2) + ' 0 0 cm /Im0 Do Q';
      obj(o.pid, function () {
        push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + A4.w.toFixed(2) + ' ' + A4.h.toFixed(2) + '] /Resources << /XObject << /Im0 ' + o.iid + ' 0 R >> >> /Contents ' + o.cid + ' 0 R' +
          (o.links.length ? ' /Annots [' + o.links.map(function (id) { return id + ' 0 R'; }).join(' ') + ']' : '') + ' >>');
      });
      obj(o.cid, function () { push('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream'); });
      obj(o.iid, function () {
        push('<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpg.length + ' >>\nstream\n');
        push(p.jpg); push('\nendstream');
      });
      p.links.forEach(function (l, k) {
        /* a hívó a bal felső sarokból mér; a PDF a bal alsóból */
        var rect = '[' + num(l.x) + ' ' + num(A4.h - l.y - l.h) + ' ' + num(l.x + l.w) + ' ' + num(A4.h - l.y) + ']';
        var target = l.uri ? '/A << /S /URI /URI ' + literal(l.uri) + ' >>' : '/Dest ' + dest(l.page, l.top);
        obj(o.links[k], function () { push('<< /Type /Annot /Subtype /Link /Rect ' + rect + ' /Border [0 0 0] /F 4 ' + target + ' >>'); });
      });
    });
    if (outRoot) {
      var first = rootKids;
      obj(outRoot, function () { push('<< /Type /Outlines /First ' + first[0].id + ' 0 R /Last ' + first[first.length - 1].id + ' 0 R /Count ' + first.length + ' >>'); });
      flat.forEach(function (e) {
        var sib = e.parent.kids, k = sib.indexOf(e);
        obj(e.id, function () {
          push('<< /Title ' + textString(e.it.title || '') + ' /Parent ' + e.parent.id + ' 0 R' +
            (k > 0 ? ' /Prev ' + sib[k - 1].id + ' 0 R' : '') + (k < sib.length - 1 ? ' /Next ' + sib[k + 1].id + ' 0 R' : '') +
            (e.kids.length ? ' /First ' + e.kids[0].id + ' 0 R /Last ' + e.kids[e.kids.length - 1].id + ' 0 R /Count ' + (e.it.open ? e.kids.length : -e.kids.length) : '') +
            ' /Dest ' + dest(e.it.page, e.it.top) + ' >>');
        });
      });
    }
    obj(info, function () {
      push('<< /Title ' + textString(opts.title || 'Érettségi feladatsor') + ' /Creator ' + textString(opts.creator || 'Érettségi felkészítő – közös Ismétlés') +
        ' /Producer ' + textString('ERS.pdf') + ' /CreationDate (' + pdfDate(opts.date || new Date()) + ')' + (opts.subject ? ' /Subject ' + textString(opts.subject) : '') + ' >>');
    });
    var xref = pos;
    var x = 'xref\n0 ' + (n + 1) + '\n0000000000 65535 f \n';
    for (var i = 1; i <= n; i++) x += ('0000000000' + offsets[i]).slice(-10) + ' 00000 n \n';
    push(x);
    push('trailer\n<< /Size ' + (n + 1) + ' /Root 1 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    var out = new Uint8Array(pos), o = 0;
    parts.forEach(function (b) { out.set(b, o); o += b.length; });
    return out;
  }

  /* szövegtördelés a canvasra: sorok adott szélességre (szóhatáron; a túl hosszú szót betűnként) */
  function wrap(ctx, text, maxW) {
    var words = String(text || '').split(/\s+/).filter(Boolean), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width <= maxW) { cur = t; return; }
      if (cur) lines.push(cur);
      if (ctx.measureText(w).width <= maxW) { cur = w; return; }
      var piece = '';
      for (var i = 0; i < w.length; i++) { if (ctx.measureText(piece + w[i]).width > maxW) { lines.push(piece); piece = ''; } piece += w[i]; }
      cur = piece;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function loadImage(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { if (im.decode) im.decode().then(function () { res(im); }, function () { res(im); }); else res(im); };
      im.onerror = function () { rej(new Error('A kép nem tölthető be: ' + src)); };
      im.src = src;
    });
  }

  var api = { create: create, wrap: wrap, loadImage: loadImage, A4: A4, SCALE: SCALE };
  root.ERSPDF = api;
  if (root.ERS) root.ERS.pdf = api;
})(typeof window !== 'undefined' ? window : globalThis);
