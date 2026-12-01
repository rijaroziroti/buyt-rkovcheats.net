# Escape from Tarkov hacks / cheats — keyword inventory vs competitor research

Generated: 2026-11-30. Updated: 2026-12-01 — removed Valorant terms (agent/spike/shield ESP), added quest/container/exfil ESP, canonical ESP pillar `/blog/tarkov-esp-explained/` only (`/blog/esp/` 301).

## 1. Your site inventory (grouped)

Source: deduped phrases in [`src/config/seoKeywords.ts`](../src/config/seoKeywords.ts) → `SITE_SEO_KEYWORDS`, plus per-route `ROUTE_KEYWORD_FOCUS` (max 12 terms in `<meta name="keywords">` via `getMetaKeywordsForPath()`).

### Head / buy intent

- tarkov hacks, tarkov cheats
- buy tarkov hacks, buy tarkov cheats
- best tarkov hacks 2026, best tarkov cheats 2026
- private tarkov cheat
- undetected tarkov hacks, undetected tarkov cheats, tarkov cheats undetected
- compare tarkov hacks, tarkov hacks lite vs pro, lite vs pro tarkov hacks
- tarkov hacks price, tarkov hack price, tarkov cheats price, cheap tarkov hacks
- how to get tarkov hacks, how to get tarkov scripts
- instant delivery tarkov cheat
- buytarkovcheats.net

### ESP / awareness (Lite)

- tarkov esp, tarkov wallhack, tarkov map hack
- player esp tarkov, tarkov player esp, pmc esp tarkov
- quest helper tarkov, quest esp tarkov, container esp tarkov, exfil esp tarkov
- skeleton esp tarkov, tarkov box esp, tarkov health esp, health bar esp tarkov
- tarkov weapon esp, tarkov ability esp, ability esp tarkov, utility esp tarkov
- tarkov radar, 2d radar tarkov, tarkov radar hack, tarkov radar overlay
- tarkov snaplines, tarkov chams, tarkov utility esp
- fog of war wallhack tarkov (blog + global list)

### Aim / combat (Pro)

- tarkov script, tarkov aimbot, tarkov aimbot cheat
- tarkov soft aim, soft aim tarkov, tarkov soft aim settings
- visibility check aimbot tarkov, colorbot tarkov, tarkov glow esp
- tarkov silent aim, silent aim tarkov, smart aim tarkov, bone aim tarkov
- tarkov triggerbot, aimbot smoothing tarkov
- tarkov no recoil, tarkov recoil control, tarkov recoil control macros
- tarkov movement assist, script smoothing tarkov

### Utilities / risk / status

- tarkov hwid spoofer, tarkov hwid ban, tarkov hwid ban reset, hwid ban tarkov
- VAN 152 tarkov
- tarkov skin changer, tarkov unlock all
- tarkov dma cheat, tarkov cloud dma, tarkov external cheat, external loader tarkov
- vanguard tarkov, tarkov anti cheat, tarkov ban risk
- tarkov cheat status, tarkov hack status, patch-ready tarkov hacks, tarkov patch day cheats
- tarkov stream proof, streamproof Escape from Tarkov
- tarkov loader setup, tarkov cheat troubleshooting

### Community

- tarkov hacks reviews, tarkov cheat forum, tarkov cheat discussion
- tarkov security discussions, tarkov cheat updates

### Removed (off-niche / wrong game)

These were pruned so meta and global lists stay Escape from Tarkov-native:

- tarkov cash esp, supply esp tarkov, tarkov ammo crate ESP
- tarkov hide spot esp, tarkov camera esp (container esp **added** Dec 2026 on Lite + loot blog)
- tarkov hazard esp, structure esp tarkov (structure)

---

## 2. Competitor research (public SERP pages — terms only)

Domains reviewed for wording patterns (not copied): **procheat.pro**, **buytarkovcheat.com**, **cheatsfortarkov.com**, **madchad.net**, **saturnspoofer.com** (Escape from Tarkov ESP / ban / HWID articles).

| Cluster | Terms competitors emphasize |
|--------|-----------------------------|
| Buy / trust | private tarkov cheat, undetected, instant delivery, best tarkov cheats 2026, compare tiers |
| ESP | player esp, agent esp, skeleton esp, spike esp, weapon esp, ability esp, shield esp, snaplines, glow |
| Aim | aimbot, soft aim, silent aim, triggerbot, **colorbot**, visibility check, recoil control |
| Wallhack education | fog of war limits, wallhack through walls (informational) |
| HWID | hwid spoofer, hwid ban reset, **VAN 152**, hardware ban |
| Patch / status | cheat status, patch day, loader setup, BattlEye updates |

---

## 3. Gap matrix (after this pass)

| Keyword | On buytarkovcheats.net | Competitor strength | Primary route / action |
|--------|----------------------|---------------------|-------------------------|
| private tarkov cheat | Y — meta `/`, hub, FAQ | High | `/`, `/products/tarkov-hacks/` |
| undetected tarkov cheats | Y — meta home, hub, ban-risk blog | High | `/`, `/blog/ban-risk-official/` |
| quest helper tarkov | Y — meta Lite, product bullets | Medium | `/products/tarkov-hacks/lite/` |
| container esp tarkov | Y — meta + loot blog | Medium | `/blog/tarkov-loot-esp/` |
| exfil esp tarkov | Y — meta Lite + ESP guide | Medium | `/blog/tarkov-esp-explained/` |
| colorbot tarkov | Y — meta Pro | Medium (ProCheat) | `/products/tarkov-hacks/pro/` |
| visibility check aimbot | Y — meta Pro, feature bullets | Medium | Pro + home combat card |
| tarkov glow esp | Y — meta Pro, global list | Low–Medium | Pro meta |
| fog of war wallhack | Y — blog esp routes + new H2 | Medium (Saturn) | `/blog/tarkov-esp-explained/` |
| VAN 152 tarkov | Y — support, FAQ meta | Medium (Saturn) | `/support/`, `/faq/` |
| tarkov patch day cheats | Y — status, support | Medium | `/status/`, `/support/` |
| best tarkov cheats 2026 | Y — home, hub (prioritized in meta order) | High | `/`, hub |
| instant delivery tarkov cheat | Y — hub meta | Medium | `/products/tarkov-hacks/` |
| tarkov cash / supply / ammo crate esp | **Removed** | N/A (wrong niche) | — |

---

## 4. Per-route meta focus (12-term cap)

After `META_TAIL` merge and slice, priority routes target:

| Route | Focus terms (first in list) |
|-------|----------------------------|
| `/` | hacks, cheats, buy, best 2026, private cheat, undetected, patch-ready, esp, cheat status |
| `/products/tarkov-hacks/` | buy, private cheat, compare, best 2026, lite vs pro, price, undetected, instant delivery |
| `/products/tarkov-hacks/lite/` | esp, loot, extract, exfil, container, quest, player esp, wallhack, radar, snaplines, chams |
| `/products/tarkov-hacks/pro/` | aimbot, visibility check, soft aim, triggerbot, colorbot, silent aim, no recoil, glow esp, script |
| `/support/` | troubleshooting, loader, VAN 152, hwid ban, patch day |
| `/blog/tarkov-esp-explained/` | canonical ESP/map hack pillar (`/blog/esp/` → 301 here) |

Full export: `npm run seo:inventory` → [`docs/seo-inventory.csv`](seo-inventory.csv).

---

## 5. Maintenance

1. After title/description edits: `npm run seo:meta`
2. Before deploy: `npm run build:lean`
3. Re-export inventory when adding routes: `npm run seo:inventory`
4. When competitors shift SERP: add terms to `GAP_AND_COMPETITOR_KEYWORDS` and matching `ROUTE_KEYWORD_FOCUS` entry; remove weak terms to stay at 12 meta tags per URL.