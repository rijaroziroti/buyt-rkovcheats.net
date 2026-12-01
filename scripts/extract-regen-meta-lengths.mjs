/**
 * Parse regenerate-all-seo-meta.mjs META descriptions/titles (no side effects).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let src = fs.readFileSync(path.join(ROOT, 'scripts/regenerate-all-seo-meta.mjs'), 'utf8');
const start = src.indexOf('const META = {');
const end = src.indexOf('const BLOG = {');
let block = src.slice(start, end);
block = block.replace('const META =', 'var META =');
// append BLOG and FORUM merge
const blogStart = src.indexOf('const BLOG = {');
const blogEnd = src.indexOf('for (const [slug, meta] of Object.entries(BLOG))');
const forumStart = src.indexOf('const FORUM = {');
const forumEnd = src.indexOf('for (const [slug, meta] of Object.entries(FORUM))');
const tail = `
${src.slice(blogStart, blogEnd)}
for (const [slug, meta] of Object.entries(BLOG)) {
  META[\`/blog/\${slug}/\`] = meta;
}
${src.slice(forumStart, forumEnd)}
for (const [slug, meta] of Object.entries(FORUM)) {
  META[\`/forum/\${slug}/\`] = meta;
}
META;
`;
const sandbox = {};
const meta = vm.runInNewContext(block + tail, sandbox);
const bad = [];
for (const [route, e] of Object.entries(meta)) {
  if (e.title.length > 60) bad.push({ route, kind: 'title', len: e.title.length, val: e.title });
  if (e.description.length > 150) bad.push({ route, kind: 'desc', len: e.description.length, val: e.description });
}
bad.sort((a, b) => b.len - a.len);
for (const x of bad) console.log(`${x.kind} ${x.len} ${x.route}\n  ${x.val}\n`);
console.log(`Total: ${bad.length}`);