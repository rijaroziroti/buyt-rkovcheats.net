/**
 * Light humanization pass on blog body copy (keeps meaning, drops stiff repetition).
 */
import fs from 'node:fs';
import path from 'node:path';

const file = path.join(process.cwd(), 'src/data/blog/posts.ts');
let s = fs.readFileSync(file, 'utf8');

const reps = [
  ['Escape from Tarkov on PC via the Escape from Tarkov.', 'Tarkov on PC via your launcher.'],
  ['combat tiers through buytarkovcheats.net', 'tiers through buytarkovcheats.net'],
  ['through buytarkovcheats.net instead', 'through us instead'],
  ['Pick an access plan at', 'Pick a tier at'],
  ['access plan', 'tier'],
  ['feature set', 'tier'],
  ['Third-party software', 'Any loader'],
  ['It is important to note that', ''],
  ['In conclusion,', ''],
  ['Additionally,', 'Also,'],
  ['Furthermore,', ''],
];

for (const [from, to] of reps) {
  if (!from) continue;
  s = s.split(from).join(to);
}

// Second mention in a row: long form game name -> Tarkov in prose (careful: keep SEO in titles already done)
s = s.replace(
  /(text: "[^"]{0,80})Escape from Tarkov(?=[^"]{0,120}")/g,
  '$1Tarkov',
);

fs.writeFileSync(file, s, 'utf8');
console.log('Blog body light pass done');