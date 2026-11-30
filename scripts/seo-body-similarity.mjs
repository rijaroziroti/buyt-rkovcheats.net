/**
 * Near-duplicate body text across blog + forum (dist HTML).
 * Run after: npm run build:lean
 * Writes: docs/duplicate-content-report.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'docs', 'duplicate-content-report.md');

const JACCARD_THRESHOLD = 0.55;
const OPENING_LEN = 220;

if (!fs.existsSync(dist)) {
  console.error('dist missing — run npm run build:lean first');
  process.exit(1);
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMainText(html, kind) {
  let chunk = html;
  if (kind === 'forum') {
    const m = html.match(/class="forum-detail-copy"[^>]*>([\s\S]*?)<\/div>/i);
    if (m) chunk = m[1];
  } else if (kind === 'blog') {
    const m = html.match(/class="[^"]*blog-article__prose[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/article>/i);
    if (!m) {
      const m2 = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
      if (m2) chunk = m2[1];
    } else chunk = m[1];
  }
  return stripHtml(chunk);
}

function tokenSet(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
  return new Set(words);
}

function jaccard(a, b) {
  const inter = [...a].filter((x) => b.has(x)).length;
  const union = new Set([...a, ...b]).size;
  return union === 0 ? 0 : inter / union;
}

function walkHtml(dir, prefix, acc) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkHtml(p, `${prefix}${name}/`, acc);
    else if (name === 'index.html' && (prefix.startsWith('blog/') || prefix.startsWith('forum/'))) {
      if (prefix === 'blog/' || prefix === 'forum/') continue;
      const route = `/${prefix}`;
      const kind = prefix.startsWith('blog/') ? 'blog' : 'forum';
      const html = fs.readFileSync(p, 'utf8');
      const text = extractMainText(html, kind);
      if (text.length < 80) continue;
      acc.push({ route, kind, text, opening: text.slice(0, OPENING_LEN), tokens: tokenSet(text) });
    }
  }
}

const pages = [];
walkHtml(dist, '', pages);

const openingMap = new Map();
for (const p of pages) {
  const key = p.opening.toLowerCase().replace(/\s+/g, ' ').trim();
  if (key.length < 40) continue;
  if (!openingMap.has(key)) openingMap.set(key, []);
  openingMap.get(key).push(p.route);
}

const duplicateOpenings = [...openingMap.entries()].filter(([, routes]) => routes.length > 1);

const pairs = [];
for (let i = 0; i < pages.length; i++) {
  for (let j = i + 1; j < pages.length; j++) {
    const a = pages[i];
    const b = pages[j];
    const score = jaccard(a.tokens, b.tokens);
    if (score >= JACCARD_THRESHOLD) {
      pairs.push({ a: a.route, b: b.route, score: score.toFixed(2), kinds: `${a.kind}/${b.kind}` });
    }
  }
}
pairs.sort((x, y) => Number(y.score) - Number(x.score));

const severe = pairs.filter((p) => Number(p.score) >= 0.72);

const lines = [
  '# Duplicate content report (body similarity)',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  `Scanned **${pages.length}** blog/forum URLs in \`dist/\`.`,
  '',
  '## Thresholds',
  '',
  `- Jaccard word overlap ≥ **${JACCARD_THRESHOLD}** flagged as near-duplicate.`,
  `- Opening paragraph match: first **${OPENING_LEN}** characters identical (normalized).`,
  '',
  '## Summary',
  '',
  `| Metric | Count |`,
  `|--------|------:|`,
  `| High Jaccard pairs (≥${JACCARD_THRESHOLD}) | ${pairs.length} |`,
  `| Severe pairs (≥0.72) | ${severe.length} |`,
  `| Duplicate openings | ${duplicateOpenings.length} |`,
  '',
  '## Severe pairs (review first)',
  '',
];

if (severe.length === 0) {
  lines.push('_None at ≥0.72._', '');
} else {
  for (const row of severe.slice(0, 30)) {
    lines.push(`- **${row.score}** ${row.a} ↔ ${row.b} (${row.kinds})`);
  }
  if (severe.length > 30) lines.push(`- … and ${severe.length - 30} more`, '');
  lines.push('');
}

lines.push('## All flagged Jaccard pairs (top 40)', '');
if (pairs.length === 0) {
  lines.push('_None._', '');
} else {
  for (const row of pairs.slice(0, 40)) {
    lines.push(`- ${row.score} ${row.a} ↔ ${row.b}`);
  }
  if (pairs.length > 40) lines.push(`- … and ${pairs.length - 40} more`, '');
  lines.push('');
}

lines.push('## Duplicate opening paragraphs', '');
if (duplicateOpenings.length === 0) {
  lines.push('_None._', '');
} else {
  for (const [open, routes] of duplicateOpenings.slice(0, 15)) {
    lines.push(`- ${routes.join(', ')}`, `  > ${open.slice(0, 120)}…`, '');
  }
}

lines.push(
  '## Maintainer notes',
  '',
  '- Prefer rewriting flagged forum threads or tightening meta + first paragraph; use GSC impressions before mass noindex.',
  '- Re-run: `npm run build:lean && node scripts/seo-body-similarity.mjs`.',
  '',
);

fs.writeFileSync(OUT, lines.join('\n'));
console.log(`Wrote ${OUT}`);
console.log(
  JSON.stringify({
    pages: pages.length,
    pairs: pairs.length,
    severe: severe.length,
    duplicateOpenings: duplicateOpenings.length,
  }),
);