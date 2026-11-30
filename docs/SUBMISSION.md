# Course / upload submission (≤100 MB per file)

## Verified locally

```bash
npm run submission:size
```

- **Source tree** (excludes `node_modules/`, `dist/`, `.git/`): ~16 MB  
- **Largest tracked file**: `public/brand/valorant-favicon-source.png` (~2 MB) — under 100 MB  
- **Do not zip `node_modules`** — includes `workerd.exe` (~106 MB) and blows the limit  

## What to upload

Zip the project root **`h-cksvalorant.net-main`** with:

| Include | Exclude |
|---------|---------|
| `src/`, `public/`, `scripts/`, `config/` examples, `docs/`, `package.json`, `astro.config.mjs`, `wrangler.toml` | `node_modules/`, `dist/`, `.git/`, `.wrangler/`, `config/seo.local.env` |

Recipient runs: `npm install` → `npm run build:lean` → `npm run check`

## Valorant-only scope

All routes under `/products/valorant-hacks/`. No Apex / other-game product paths in this repo. Forum slugs like `cave-*` are Valorant preset nicknames (URLs unchanged for SEO).