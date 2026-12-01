# Escape from Tarkov–only cleanup audit (2026-12-01)

## Scope

Single deployable site: **buytarkovcheats.net** (`buyt-rkovcheats.net-main`).  
Do **not** copy files from `h-cksvalorant.net-main`, `buyche-tscs2.net-main`, etc. into this tree.

## Removed

| Item | Reason |
|------|--------|
| `valorant-src/` | Legacy Valorant template (deleted earlier) |
| `scripts/convert-to-tarkov.ps1` | One-time Valorant→Tarkov migration |
| `scripts/tarkov-gameplay-cleanup.ps1` | One-time Riot→BattlEye string pass |
| `scripts/tarkov-map-names.mjs` | One-time CS2/Apex→Tarkov pass |
| `scripts/tarkov-terminology-pass2.*` | One-time terminology pass |

## Copy fixed (src)

- Forum: Vandal/Phantom → AK-74/M4A1; “starter Vandals” → Tarkov economy wording
- `pageSeoForum`: “spike timers” → quest/extract markers
- `pageSeoBlog`: “killcam” → death screen review

## Dependencies

All `package.json` dependencies are in use (Astro, sitemap, Tailwind, Lucide, Tabler/starwind, Embla hero, Sharp, Wrangler). **No packages removed.**

## Upload limit (100 MB per file)

```bash
npm run submission:size
```

- Source zip (no `node_modules/`): **~15.6 MB**
- Largest source asset: **&lt; 1 MB**
- **Exclude `node_modules/`** — contains `workerd.exe` (~106 MB)

## Verify after changes

```bash
npm run build:lean
npm run check
npm run seo:audit
npm run submission:size
```