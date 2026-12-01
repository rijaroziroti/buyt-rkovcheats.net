# Editorial voice

Mirrors `.cursor/rules/content-voice.mdc` for humans editing copy outside Cursor.

## Tone

- Conversational, direct, like explaining to someone in Discord—not a press release.
- Short paragraphs; one idea per blog `p` block.
- Contractions are fine (you're, don't, won't) when they sound natural.
- Limit em-dashes; use commas, periods, or colons.

## Escape from Tarkov accuracy

- Game: **Escape from Tarkov** (Tarkov after first mention in a section).
- Anti-cheat: **BattlEye** (not ban-proof, not "undetected forever").
- Modes: **PMC**, **Scav**, **live raids**, **offline** / hideout **shooting range**—not Valorant lobbies, spikes, or agents.
- No Valorant killcam; say **death screen**, **reports**, or **clips** if needed.

## Terminology map (site copy)

| Avoid | Prefer |
|-------|--------|
| Vandal, Phantom, Spectre, Odin | AK-74, M4A1, MP5, or "your main weapon" |
| ability timer ESP | loot ESP, container tags, quest markers (match module) |
| online raid (repeated) | live raid(s), matchmaking, live servers |
| enemy agents | PMCs, players, Scavs |
| custom lobby (Valorant) | offline raid, local test |
| killcam | death screen, spectator views |
| restactical gear | search results (fix corruption) |
| console code list | cheat-code scams, fake generators |

## Product module names (match `products.ts` / UI)

- **Lite:** Player ESP, loot/callouts, radar, FOV, stream-proof overlay.
- **Pro:** adds **Aimbot**, **soft aim**, **target priority**, **triggerbot**, **recoil control** (macros/profiles).
- Capitalize feature names in UI; in prose you can say "aimbot" and "soft aim" when clearer.

## SEO and facts

- Keywords only where a reader would say them (Tarkov hacks, ESP, aimbot, radar).
- No invented stats, player counts, or detection rates.
- Do not invent features beyond `src/data/products.ts`.

## High-impact files

`src/data/blog/posts.ts`, `src/data/blog/humanSeoSections.ts`, `src/data/faq.ts`, `src/i18n/en.ts`, `src/data/products.ts`, `src/data/tarkovCheatVsLegit.ts`

Phase 2 (later): `src/config/pageSeo*.ts`, `src/data/forum.ts`