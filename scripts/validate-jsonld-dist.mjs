/**
 * Local Rich Results–oriented JSON-LD checks on built HTML (no Google API).
 * Run after: npm run build:lean
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const ALLOWED = new Set([
  'WebSite',
  'Organization',
  'WebPage',
  'CollectionPage',
  'BreadcrumbList',
  'Article',
  'BlogPosting',
  'FAQPage',
  'Product',
  'DiscussionForumPosting',
  'HowTo',
  'ItemList',
  'SoftwareApplication',
]);

function walkHtml(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkHtml(p, acc);
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

function relPage(file) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

const files = walkHtml(dist).filter((f) => !f.endsWith('404.html'));
const errors = [];
const typeCounts = new Map();

for (const file of files) {
  const page = relPage(file);
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (blocks.length === 0) {
    errors.push({ page, issue: 'missing JSON-LD' });
    continue;
  }
  for (const [, raw] of blocks) {
    let data;
    try {
      data = JSON.parse(raw.trim());
    } catch {
      errors.push({ page, issue: 'invalid JSON in ld+json' });
      continue;
    }
    const nodes = Array.isArray(data) ? data : data['@graph'] ? data['@graph'] : [data];
    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue;
      const type = node['@type'];
      const types = Array.isArray(type) ? type : type ? [type] : [];
      for (const t of types) {
        typeCounts.set(t, (typeCounts.get(t) ?? 0) + 1);
        if (!ALLOWED.has(t)) errors.push({ page, issue: `unexpected @type: ${t}` });
      }
      if (types.includes('Product')) {
        if (!node.name) errors.push({ page, issue: 'Product missing name' });
        const offers = node.offers;
        const price = offers?.price ?? offers?.lowPrice;
        if (offers && !price) errors.push({ page, issue: 'Product offers missing price' });
      }
      if (types.includes('Article') && !node.headline) {
        errors.push({ page, issue: 'Article missing headline' });
      }
      if (types.includes('DiscussionForumPosting') && !node.headline) {
        errors.push({ page, issue: 'DiscussionForumPosting missing headline' });
      }
    }
  }
}

const report = {
  pagesChecked: files.length,
  jsonLdErrors: errors.length,
  errors: errors.slice(0, 40),
  typeCounts: Object.fromEntries([...typeCounts.entries()].sort((a, b) => b[1] - a[1])),
};

if (errors.length) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}
console.log('validate-jsonld-dist: OK');
console.log(JSON.stringify(report));