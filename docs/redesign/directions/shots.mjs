// Képernyőképek a két irány mintaoldalairól: 390 és 1280 px, világos és sötét.
// node docs/redesign/directions/shots.mjs [a|b ...] [--full] [--only=lecke-irodalom]
import path from 'node:path';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/npm-tools/node_modules/playwright'); }

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const dirs = args.filter(a => /^[ab]$/.test(a)); if (!dirs.length) dirs.push('a', 'b');
const full = args.includes('--full');
const only = (args.find(a => a.startsWith('--only=')) || '').slice(7);
const PAGES = ['portal', 'ma', 'lecke-irodalom', 'lecke-tori', 'lecke-matek'].filter(p => !only || p === only);
const browser = await pw.chromium.launch();
for (const d of dirs) {
  const out = path.join(HERE, d, 'shots'); fs.mkdirSync(out, { recursive: true });
  for (const scheme of ['light', 'dark']) for (const w of [390, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 800 }, deviceScaleFactor: 1, colorScheme: scheme });
    const pg = await ctx.newPage();
    for (const p of PAGES) {
      await pg.goto(pathToFileURL(path.join(HERE, d, p + '.html')).href);
      await pg.evaluate(() => document.fonts.ready);
      const file = path.join(out, `${p}-${w}-${scheme}.jpg`);
      await pg.screenshot({ path: file, type: 'jpeg', quality: 78, fullPage: full || p.startsWith('lecke') });
    }
    await ctx.close();
  }
}
await browser.close();
console.log('kész');
