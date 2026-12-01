// A data/learn/<lecke>.json fájlok formai ellenőrzése.
// Használat: node scripts/check-learn.mjs [lecke-id ...]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const ids = process.argv.slice(2).length ? process.argv.slice(2)
  : readdirSync(join(root, 'data/learn')).filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, ''));
let errs = 0, warns = 0, nQ = 0; const ansPos = [0, 0, 0, 0]; let longest = 0;
const E = (id, m) => { errs++; console.log(`✗ ${id}: ${m}`); };
const Wn = (id, m) => { warns++; console.log(`! ${id}: ${m}`); };
for (const id of ids) {
  const p = join(root, 'data/learn', id + '.json');
  if (!existsSync(join(root, 'data/lessons', id + '.json'))) { E(id, 'nincs ilyen lecke'); continue; }
  if (!existsSync(p)) { E(id, 'hiányzik a data/learn fájl'); continue; }
  let d; try { d = JSON.parse(readFileSync(p, 'utf8')); } catch (e) { E(id, 'hibás JSON: ' + e.message); continue; }
  const lesson = JSON.parse(readFileSync(join(root, 'data/lessons', id + '.json'), 'utf8'));
  if (d.id !== id) E(id, 'az id nem egyezik');
  if (!Array.isArray(d.goals) || d.goals.length < 3 || d.goals.length > 5) E(id, 'goals: 3–5 elem kell');
  (d.goals || []).forEach((g, i) => { if (typeof g !== 'string' || g.length < 15 || g.length > 220) E(id, `goals[${i}] hossza`); });
  if (!Array.isArray(d.stepQuiz)) { E(id, 'stepQuiz hiányzik'); continue; }
  const per = [0, 0, 0, 0, 0, 0]; const seen = new Set();
  const quickQs = new Set(((lesson.check || {}).quick || []).map(q => q.q.trim().toLowerCase()));
  d.stepQuiz.forEach((q, i) => {
    const w = `stepQuiz[${i}]`;
    if (!Number.isInteger(q.step) || q.step < 0 || q.step > 5) return E(id, `${w}.step 0–5 legyen`);
    per[q.step]++;
    if (!q.id || !/^s[0-5][a-c]$/.test(q.id)) E(id, `${w}.id formája s<lépés><a|b|c>`);
    if (seen.has(q.id)) E(id, `${w}.id ismétlődik`); seen.add(q.id);
    if (typeof q.q !== 'string' || q.q.length < 10) E(id, `${w}.q`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some(o => typeof o !== 'string' || !o.trim())) E(id, `${w}.options: 4 nem üres szöveg`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) E(id, `${w}.answer 0–3`);
    if (typeof q.explain !== 'string' || q.explain.length < 15) E(id, `${w}.explain`);
    if (typeof q.basis !== 'string' || !q.basis) E(id, `${w}.basis (melyik leckemezőből) hiányzik`);
    if (quickQs.has(String(q.q).trim().toLowerCase())) E(id, `${w} szó szerint egyezik egy Önellenőrzés-kérdéssel`);
    if (Array.isArray(q.options) && q.options.length === 4 && Number.isInteger(q.answer)) {
      nQ++; ansPos[q.answer]++;
      const lens = q.options.map(o => o.length), mx = Math.max(...lens);
      if (lens[q.answer] === mx && lens.filter(x => x === mx).length === 1) longest++;
      if (new Set(q.options.map(o => o.trim().toLowerCase())).size < 4) E(id, `${w}: ismétlődő válaszlehetőség`);
    }
  });
  per.forEach((n, s) => { if (n < 1) E(id, `a(z) ${s}. lépéshez nincs kérdés`); if (n > 3) E(id, `a(z) ${s}. lépéshez túl sok kérdés (${n})`); });
}
if (nQ) {
  console.log(`\nKérdések: ${nQ}; helyes válasz helye: ${ansPos.join(' / ')}; a helyes a leghosszabb: ${Math.round(100 * longest / nQ)}%`);
  if (longest / nQ > 0.35) Wn('összesen', 'a helyes válasz túl gyakran a leghosszabb (cél: legfeljebb 35%)');
  if (Math.max(...ansPos) / nQ > 0.4) Wn('összesen', 'a helyes válasz helye nem elég kiegyenlített');
}
console.log(`Hibák: ${errs}, figyelmeztetések: ${warns}`);
process.exit(errs ? 1 : 0);
