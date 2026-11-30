/**
 * Report upload-friendly project size (excludes node_modules, dist, .git).
 * Fails if any single file exceeds maxBytes (default 100 MB).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const skipDirs = new Set([
  'node_modules',
  'dist',
  '.git',
  '.cursor',
  '.wrangler',
  'source-site',
  'h-cksvalorant.net-main',
  'agent-tools',
]);
const maxBytes = Number(process.env.SUBMISSION_MAX_FILE_BYTES) || 100 * 1024 * 1024;

let total = 0;
const oversized = [];

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else {
      const st = fs.statSync(p);
      total += st.size;
      if (st.size > maxBytes) {
        oversized.push({ rel: path.relative(root, p).replace(/\\/g, '/'), mb: (st.size / 1024 / 1024).toFixed(2) });
      }
    }
  }
}

walk(root);

const mb = (total / 1024 / 1024).toFixed(2);
console.log(`Submission source size (excl. node_modules, dist, .git): ${mb} MB`);
console.log(`Largest file limit: ${(maxBytes / 1024 / 1024).toFixed(0)} MB`);

if (oversized.length) {
  console.error('Files over limit:', JSON.stringify(oversized, null, 2));
  process.exit(1);
}

process.exit(0);