// A leckék `unverified` mezőiből készít egy tanárnak/ellenőrzőnek szóló listát.
// Kimenet: build/nem-igazolt-allitasok.md
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'data/lessons');
const lessons = readdirSync(dir).filter(f => f.endsWith('.json')).sort()
  .map(f => JSON.parse(readFileSync(join(dir, f), 'utf8')));

const withItems = lessons.filter(l => (l.unverified || []).length);
const total = withItems.reduce((s, l) => s + l.unverified.length, 0);

let md = `# Nem igazolt állítások – magyar érettségi (középszint) tanulóoldal

**Mi ez a fájl?** Ez nem tételsor és nem tananyag, a tanuláshoz nincs rá szükséged.
Ez egy átláthatósági lista annak, aki ellenőrizni szeretné az oldalt (pl. egy tanárnak):
azokat az apró tényállításokat gyűjti össze, amelyeket a készítés során nem sikerült
hiteles forrással megerősíteni.

Hogyan kezeli ezeket az oldal:
- a bizonytalan adat a legtöbb esetben **kimaradt**, vagy óvatos megfogalmazással szerepel;
- a kiemelő dobozokba (Egy percben, Érettségin ez kell, Jegyezd meg) és a kvízek helyes válaszaiba egyik sem került;
- a szóbeli tételek címei a hivatalos, 2026-os kormányhivatali tételsorból valók – azok ellenőrzöttek, ezért nem szerepelnek itt.

Összesen: ${total} állítás, ${withItems.length} leckében.
`;
const oral = JSON.parse(readFileSync(join(root, 'data/oral.json'), 'utf8'));
const oc = ['nyelv', 'irodalom'].flatMap(k => (oral[k] || []).filter(o => (o.caution || []).some(c => /ellenőriz|igazol|vitatott/.test(c))).map(o => ({ k, o })));
for (const l of withItems) {
  md += `\n## ${l.title} (${l.id})\n\n` + l.unverified.map(u => `- ${u}`).join('\n') + '\n';
}
if (oc.length) {
  md += `\n## Szóbeli tételvázlatok – óvatosan kezelt pontok\n\n` + oc.map(({ k, o }) => `- ${k === 'nyelv' ? 'Nyelvi' : 'Irodalmi'} ${o.n}. tétel: ${o.caution.join(' ')}`).join('\n') + '\n';
}
mkdirSync(join(root, 'build'), { recursive: true });
writeFileSync(join(root, 'build/nem-igazolt-allitasok.md'), md);
console.log(`build/nem-igazolt-allitasok.md: ${total} állítás, ${withItems.length} lecke`);
