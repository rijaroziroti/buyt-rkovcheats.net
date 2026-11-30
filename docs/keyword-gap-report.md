# Valorant hacks / cheats — keyword inventory vs competitor research

Generated: 2026-11-30. Updated again same day: `USER_COMPETITOR_BATCH_KEYWORDS` (legit ESP, internal/external, lifetime/monthly, ranked, updates log, footstep/money ESP, HVCI, bhop/OBS, hypervisor, cheapest, trigger bot, etc.) — all prior terms kept.

## 1. Your site inventory (grouped)

Source: deduped phrases in [`src/config/seoKeywords.ts`](../src/config/seoKeywords.ts) → `SITE_SEO_KEYWORDS`, plus per-route `ROUTE_KEYWORD_FOCUS` (max 12 terms in `<meta name="keywords">` via `getMetaKeywordsForPath()`).

### Head / buy intent

- valorant hacks, valorant cheats
- buy valorant hacks, buy valorant cheats
- best valorant hacks 2026, best valorant cheats 2026
- private valorant cheat
- undetected valorant hacks, undetected valorant cheats, valorant cheats undetected
- compare valorant hacks, valorant hacks lite vs pro, lite vs pro valorant hacks
- valorant hacks price, valorant hack price, valorant cheats price, cheap valorant hacks
- how to get valorant hacks, how to get valorant scripts
- instant delivery valorant cheat
- hacksvalorant.net

### ESP / awareness (Lite)

- valorant esp, valorant wallhack, valorant map hack
- player esp valorant, valorant player esp, enemy player esp
- agent esp valorant, spike esp valorant, shield esp valorant
- skeleton esp valorant, valorant box esp, valorant health esp, health bar esp valorant
- valorant weapon esp, valorant ability esp, ability esp valorant, utility esp valorant
- valorant radar, 2d radar valorant, valorant radar hack, valorant radar overlay
- valorant snaplines, valorant chams, valorant utility esp
- fog of war wallhack valorant (blog + global list)

### Aim / combat (Pro)

- valorant script, valorant aimbot, valorant aimbot cheat
- valorant soft aim, soft aim valorant, valorant soft aim settings
- visibility check aimbot valorant, colorbot valorant, valorant glow esp
- valorant silent aim, silent aim valorant, smart aim valorant, bone aim valorant
- valorant triggerbot, aimbot smoothing valorant
- valorant no recoil, valorant recoil control, valorant recoil control macros
- valorant movement assist, script smoothing valorant

### Utilities / risk / status

- valorant hwid spoofer, valorant hwid ban, valorant hwid ban reset, hwid ban valorant
- VAN 152 valorant
- valorant skin changer, valorant unlock all
- valorant dma cheat, valorant cloud dma, valorant external cheat, external loader valorant
- vanguard valorant, valorant anti cheat, valorant ban risk
- valorant cheat status, valorant hack status, patch-ready valorant hacks, valorant patch day cheats
- valorant stream proof, streamproof Valorant
- valorant loader setup, valorant cheat troubleshooting

### Community

- valorant hacks reviews, valorant cheat forum, valorant cheat discussion
- valorant security discussions, valorant cheat updates

### Removed (off-niche / wrong game)

These were pruned so meta and global lists stay Valorant-native:

- valorant cash esp, supply esp valorant, valorant ammo crate ESP
- valorant hide spot esp, valorant container esp, valorant camera esp
- valorant hazard esp, structure esp valorant (structure)

---

## 2. Competitor research (public SERP pages — terms only)

Domains reviewed for wording patterns (not copied): **procheat.pro**, **buyvalorantcheat.com**, **cheatsforvalorant.com**, **madchad.net**, **saturnspoofer.com** (Valorant ESP / ban / HWID articles).

| Cluster | Terms competitors emphasize |
|--------|-----------------------------|
| Buy / trust | private valorant cheat, undetected, instant delivery, best valorant cheats 2026, compare tiers |
| ESP | player esp, agent esp, skeleton esp, spike esp, weapon esp, ability esp, shield esp, snaplines, glow |
| Aim | aimbot, soft aim, silent aim, triggerbot, **colorbot**, visibility check, recoil control |
| Wallhack education | fog of war limits, wallhack through walls (informational) |
| HWID | hwid spoofer, hwid ban reset, **VAN 152**, hardware ban |
| Patch / status | cheat status, patch day, loader setup, Vanguard updates |

---

## 3. Gap matrix (after this pass)

| Keyword | On hacksvalorant.net | Competitor strength | Primary route / action |
|--------|----------------------|---------------------|-------------------------|
| private valorant cheat | Y — meta `/`, hub, FAQ | High | `/`, `/products/valorant-hacks/` |
| undetected valorant cheats | Y — meta home, hub, ban-risk blog | High | `/`, `/blog/ban-risk-official/` |
| spike esp valorant | Y — meta Lite, blog | Medium–High | `/products/valorant-hacks/lite/`, features copy |
| agent esp valorant | Y — meta Lite, home features | Medium–High | Lite + i18n feature grid |
| shield esp valorant | Y — meta Lite | Medium | Lite product meta |
| colorbot valorant | Y — meta Pro | Medium (ProCheat) | `/products/valorant-hacks/pro/` |
| visibility check aimbot | Y — meta Pro, feature bullets | Medium | Pro + home combat card |
| valorant glow esp | Y — meta Pro, global list | Low–Medium | Pro meta |
| fog of war wallhack | Y — blog esp routes + new H2 | Medium (Saturn) | `/blog/valorant-esp-explained/` |
| VAN 152 valorant | Y — support, FAQ meta | Medium (Saturn) | `/support/`, `/faq/` |
| valorant patch day cheats | Y — status, support | Medium | `/status/`, `/support/` |
| best valorant cheats 2026 | Y — home, hub (prioritized in meta order) | High | `/`, hub |
| instant delivery valorant cheat | Y — hub meta | Medium | `/products/valorant-hacks/` |
| valorant cash / supply / ammo crate esp | **Removed** | N/A (wrong niche) | — |

---

## 4. Per-route meta focus (12-term cap)

After `META_TAIL` merge and slice, priority routes target:

| Route | Focus terms (first in list) |
|-------|----------------------------|
| `/` | hacks, cheats, buy, best 2026, private cheat, undetected, patch-ready, esp, cheat status |
| `/products/valorant-hacks/` | buy, private cheat, compare, best 2026, lite vs pro, price, undetected, instant delivery |
| `/products/valorant-hacks/lite/` | esp, spike esp, agent esp, player esp, skeleton, wallhack, shield, weapon, ability, snaplines, radar, utility |
| `/products/valorant-hacks/pro/` | aimbot, visibility check, soft aim, triggerbot, colorbot, silent aim, no recoil, glow esp, script |
| `/support/` | troubleshooting, loader, VAN 152, hwid ban, patch day |
| `/blog/valorant-esp-explained/` | fog of war + esp cluster (via `/blog/esp/` alias routes in focus map) |

Full export: `npm run seo:inventory` → [`docs/seo-inventory.csv`](seo-inventory.csv).

---

## 5. Maintenance

1. After title/description edits: `npm run seo:meta`
2. Before deploy: `npm run build:lean`
3. Re-export inventory when adding routes: `npm run seo:inventory`
4. When competitors shift SERP: add terms to `GAP_AND_COMPETITOR_KEYWORDS` and matching `ROUTE_KEYWORD_FOCUS` entry; remove weak terms to stay at 12 meta tags per URL.