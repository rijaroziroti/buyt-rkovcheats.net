import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Extract via running regen logic in dry mode - read parsed entries from pageSeo files instead
import { loadAllPageSeoMap } from './parse-page-seo.mjs';

const all = loadAllPageSeoMap();
const bad = [];
for (const [route, e] of all) {
  if ((e.title?.length ?? 0) > 60) bad.push({ route, kind: 'title', len: e.title.length, val: e.title });
  if ((e.description?.length ?? 0) > 150) bad.push({ route, kind: 'desc', len: e.description.length, val: e.description });
}
console.log(JSON.stringify(bad, null, 2));
console.log(`Total issues: ${bad.length}`);