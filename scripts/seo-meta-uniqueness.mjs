/**
 * Config-level SEO meta audit: uniqueness + length (title ≤60, description ≤150).
 * Run: node scripts/seo-meta-uniqueness.mjs
 */
import { loadAllPageSeoMap } from './parse-page-seo.mjs';

const TITLE_MAX = 60;
const DESC_MAX = 150;

const all = loadAllPageSeoMap();
const titleToRoutes = new Map();
const descToRoutes = new Map();
const errors = [];

for (const [route, entry] of all) {
  const title = entry.title ?? '';
  const description = entry.description ?? '';
  const titleLen = title.length;
  const descLen = description.length;

  if (titleLen > TITLE_MAX) {
    errors.push({ route, issue: `title length ${titleLen}`, value: title });
  }
  if (descLen > DESC_MAX) {
    errors.push({ route, issue: `description length ${descLen}`, value: description });
  }
  if (!title.trim()) errors.push({ route, issue: 'missing title' });
  if (!description.trim()) errors.push({ route, issue: 'missing description' });

  if (!titleToRoutes.has(title)) titleToRoutes.set(title, []);
  titleToRoutes.get(title).push(route);
  if (!descToRoutes.has(description)) descToRoutes.set(description, []);
  descToRoutes.get(description).push(route);
}

for (const [title, routes] of titleToRoutes) {
  if (routes.length > 1) {
    errors.push({ route: routes.join(', '), issue: 'duplicate title', value: title });
  }
}

for (const [description, routes] of descToRoutes) {
  if (routes.length > 1) {
    errors.push({ route: routes.join(', '), issue: 'duplicate description', value: description.slice(0, 80) });
  }
}

const lengths = [...all.values()].map((e) => ({
  title: e.title?.length ?? 0,
  desc: e.description?.length ?? 0,
}));

const avgDesc = Math.round(lengths.reduce((s, x) => s + x.desc, 0) / lengths.length);
const minDesc = Math.min(...lengths.map((x) => x.desc));
const maxDesc = Math.max(...lengths.map((x) => x.desc));

console.log(`Audited ${all.size} routes. Description chars: min=${minDesc} avg=${avgDesc} max=${maxDesc}`);

if (errors.length) {
  console.error('Failures:');
  for (const e of errors) console.error(e);
  process.exit(1);
}

console.log('SEO meta uniqueness and length OK.');