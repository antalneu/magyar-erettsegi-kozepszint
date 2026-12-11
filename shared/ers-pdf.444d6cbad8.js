/* ERS.pdf – függőség nélküli PDF-író a közös Ismétlés feladatsor-letöltéséhez.
   Minden oldal egy A4-es canvasra rajzolódik (fejléc, forrássor, a hivatalos feladatlapról kivágott kép), és JPEG-képként
   (DCTDecode) kerül a PDF-be. A szöveg ezért nem jelölhető ki – ezt a felület is jelzi.
   Használat:
     var doc = ERS.pdf.create({ title: '…', author: '…' });
     doc.page(function (ctx, W, H) { … rajzolás pontban (1 pt = 1/72 hüvelyk), A4: 595.28 × 841.89 … });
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
  function pdfDate(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'D:' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
  }

  function create(opts) {
    opts = opts || {};
    var pages = [];   // { jpg: Uint8Array, w, h } – a canvas mérete képpontban
    var canvas = root.document.createElement('canvas');
    canvas.width = Math.round(A4.w * SCALE); canvas.height = Math.round(A4.h * SCALE);
    var ctx = canvas.getContext('2d');
    var doc = {
      W: A4.w, H: A4.h,
      /* egy oldal: a rajzoló függvény pontban dolgozik; fehér háttérre */
      page: function (draw) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
        ctx.fillStyle = '#000000'; ctx.textBaseline = 'alphabetic';
        draw(ctx, A4.w, A4.h);
        var url = canvas.toDataURL('image/jpeg', QUALITY);
        if (url.indexOf('data:image/jpeg') !== 0) throw new Error('A böngésző nem tud JPEG-et készíteni');
        pages.push({ jpg: dataUrlBytes(url), w: canvas.width, h: canvas.height });
        return pages.length;
      },
      count: function () { return pages.length; },
      bytes: function () { return build(pages, opts); },
      blob: function () { return new Blob([build(pages, opts)], { type: 'application/pdf' }); }
    };
    return doc;
  }

  /* a PDF felépítése: katalógus, oldalfa, oldalanként oldal + tartalom + kép, információs szótár, kereszthivatkozási tábla */
  function build(pages, opts) {
    if (!pages.length) throw new Error('Üres PDF');
    var parts = [], offsets = [], pos = 0;
    var push = function (x) { var b = typeof x === 'string' ? ascii(x) : x; parts.push(b); pos += b.length; };
    var n = 2 + pages.length * 3 + 1;           // 1: katalógus, 2: oldalfa, oldalanként 3 objektum, végül az információs szótár
    var obj = function (id, body) { offsets[id] = pos; push(id + ' 0 obj\n'); body(); push('\nendobj\n'); };
    push('%PDF-1.4\n'); push(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
    obj(1, function () { push('<< /Type /Catalog /Pages 2 0 R' + (opts.lang ? ' /Lang ' + textString(opts.lang) : '') + ' >>'); });
    var kids = pages.map(function (p, i) { return (3 + i * 3) + ' 0 R'; }).join(' ');
    obj(2, function () { push('<< /Type /Pages /Count ' + pages.length + ' /Kids [' + kids + '] >>'); });
    pages.forEach(function (p, i) {
      var pid = 3 + i * 3, cid = pid + 1, iid = pid + 2;
      var content = 'q ' + A4.w.toFixed(2) + ' 0 0 ' + A4.h.toFixed(2) + ' 0 0 cm /Im0 Do Q';
      obj(pid, function () { push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + A4.w.toFixed(2) + ' ' + A4.h.toFixed(2) + '] /Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R >>'); });
      obj(cid, function () { push('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream'); });
      obj(iid, function () {
        push('<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpg.length + ' >>\nstream\n');
        push(p.jpg); push('\nendstream');
      });
    });
    var info = n;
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
