/**
 * Unique titles/descriptions per route (Escape from Tarkov–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1, PRODUCT_HUB_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';
import { sanitizePageH1 } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Escape from Tarkov Hacks 2026 | Loot ESP, Aimbot PC',
    description:
      'Buy Escape from Tarkov hacks on PC: loot ESP, wallhack, 2D radar, and Pro soft aim. Compare Lite vs Pro, BattlEye status, then loader setup.',
    h1: HOME_HERO_H1,
  },
  '/products/tarkov-hacks/': {
    title: 'Buy Escape from Tarkov Hacks | Compare Lite & Pro 2026',
    description:
      'Shop Tarkov hacks: Lite ESP, Pro aimbot, HWID spoofer, and skin utilities on one hub. See live status, module lists, and prices before checkout.',
    h1: PRODUCT_HUB_H1,
  },
  '/products/tarkov-hacks/lite/': {
    title: 'Escape from Tarkov ESP & Wallhack | Lite Radar Hack',
    description:
      'Escape from Tarkov Lite: player ESP, wallhack boxes, health bars, utility tags, and 2D radar for online raid. Check live status before you buy.',
    h1: 'Buy Escape from Tarkov ESP — Wallhack, 2D Radar & Player Boxes',
  },
  '/products/tarkov-hacks/pro/': {
    title: 'Escape from Tarkov Aimbot & ESP | Pro Soft Aim Hack',
    description:
      'Escape from Tarkov Pro adds soft aim, triggerbot, and recoil help on top of full Lite ESP. Built for PMC and Scav raids—verify status first.',
    h1: 'Buy Escape from Tarkov Aimbot — Soft Aim, Triggerbot & Full ESP',
  },
  '/products/tarkov-hacks/hwid-spoofer/': {
    title: 'Escape from Tarkov HWID Spoofer | Fix BattlEye HWID Ban',
    description:
      'Hardware flagged after a BattlEye ban? Escape from Tarkov HWID spoofer with portal steps for Windows 10/11—not for account-only restrictions.',
    h1: 'Escape from Tarkov HWID Spoofer — BattlEye Hardware Ban Fix',
  },
  '/products/tarkov-hacks/ugc/': {
    title: 'Escape from Tarkov Ban Appeal Tool | Case Templates',
    description:
      'Organize Tarkov ban appeals with templates and case notes. File evidence faster—outcomes still depend on Battlestate and BattlEye.',
    h1: 'Escape from Tarkov Ban Appeals — Appeal Templates & Case Tracking',
  },
  '/products/tarkov-hacks/unlock-all/': {
    title: 'Escape from Tarkov Skin Changer | Local Gun Preview',
    description:
      'Preview Escape from Tarkov skins and gun buddies on your client only. Teammates see real loadouts. Standalone cosmetic checkout from the hub.',
    h1: 'Escape from Tarkov Skin Changer — Local Loadout & Gun Buddy Preview',
  },
  '/products/tarkov-hacks/cloud-dma/': {
    title: 'Escape from Tarkov DMA Cheats | Cloud Hardware Path',
    description:
      'Escape from Tarkov Cloud DMA: remote hardware onboarding apart from Lite/Pro. Run the compatibility scan, then follow portal setup on Windows PC.',
    h1: 'Escape from Tarkov DMA Cheats — Cloud Radar & ESP Setup',
  },
  '/products/tarkov-hacks/utilities/': {
    title: 'Escape from Tarkov Cheat Utilities | Spoofer & Skins',
    description:
      'Compare Escape from Tarkov HWID spoofer, ban appeals, skin preview, and Cloud DMA utilities. Pick the tool that matches your PC or cosmetic goal.',
    h1: 'Escape from Tarkov Cheat Utilities — HWID Spoofer, Appeals & Skins',
  },
  '/blog/': {
    title: 'Escape from Tarkov Hack Guides | Loader & ESP Setup',
    description:
      'Escape from Tarkov loader setup, Lite vs Pro picks, BattlEye patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
    h1: 'Tarkov guides — Loader, ESP & aimbot setup',
  },
  '/forum/': {
    title: 'Escape from Tarkov Cheat Forum | ESP & Aimbot Talk',
    description:
      'Buyer threads on Escape from Tarkov ESP, aim smoothing, tier picks, and loader errors after patches. Community tips—not official Battlestate support.',
    h1: 'Tarkov forum — ESP, aimbot & loader talk',
  },
  '/reviews/': {
    title: 'Escape from Tarkov Hacks Reviews | Buyer Ratings',
    description:
      'Real ratings for Escape from Tarkov Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
    h1: 'Tarkov reviews — Lite, Pro & utility ratings',
  },
  '/faq/': {
    title: 'Escape from Tarkov Cheats FAQ | BattlEye & Loader',
    description:
      'Answers on Tarkov ban risk, BattlEye, Lite vs Pro, HWID tools, and loader access after checkout. Read before you buy on buytarkovcheats.net.',
    h1: 'Tarkov FAQ — BattlEye bans, loader & tiers',
  },
  '/terms/': {
    title: 'Escape from Tarkov Hacks Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for Escape from Tarkov cheat purchases on buytarkovcheats.net. Read before you complete checkout.',
    h1: 'Terms of Sale — Escape from Tarkov Cheat Licenses',
  },
  '/about/': {
    title: 'About buytarkovcheats.net | Escape from Tarkov PC Store',
    description:
      'Who runs buytarkovcheats.net, how we publish patch status for Escape from Tarkov loaders, and where buyers get ESP and aimbot setup help on Windows.',
    h1: 'About buytarkovcheats.net — Escape from Tarkov Hacks & Live ESP Status',
  },
  '/brand/': {
    title: 'buytarkovcheats.net Brand Kit | Logos & Links',
    description:
      'Official Escape from Tarkov Hacks logos, canonical URLs, anchor text rules, and pillar guides for reviewers, affiliates, and partners citing us.',
    h1: 'Brand Kit — Link to buytarkovcheats.net',
  },
  '/support/': {
    title: 'Escape from Tarkov Loader Support | Fix Setup Errors',
    description:
      'Open a ticket with order ID, Windows build, and BattlEye errors. Loader delivery, HWID help, and checkout questions for Escape from Tarkov buyers.',
    h1: 'Tarkov support — Loader & BattlEye setup help',
  },
  '/status/': {
    title: 'Escape from Tarkov Cheat Status | ESP Online Now?',
    description:
      'Live status for Escape from Tarkov ESP, aimbot, and utilities after game or BattlEye patches. Wait for green before official matchmaking on PC.',
    h1: 'Tarkov Cheat Status — Is ESP & Aimbot Online After Patches?',
  },
  '/privacy/': {
    title: 'Privacy Policy | buytarkovcheats.net',
    description:
      'How buytarkovcheats.net handles cookies, analytics, support tickets, and checkout partner data—and what we never store on this domain.',
    h1: 'Privacy Policy — Data on buytarkovcheats.net',
  },
  '/404/': {
    title: 'Page Not Found | buytarkovcheats.net',
    description:
      'This buytarkovcheats.net URL is gone or moved. Head home for Escape from Tarkov hacks, live ESP status, loader guides, or support.',
    h1: 'Page Not Found — Back to Escape from Tarkov Hacks',
  },
  '/go/tarkov/': {
    title: 'Checkout Escape from Tarkov Hacks | Lite or Pro',
    description:
      'Secure checkout for Escape from Tarkov Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows PC.',
    h1: 'Checkout — Escape from Tarkov Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout Escape from Tarkov Skin Changer',
    description:
      'Pay for Escape from Tarkov skin preview utilities. Cosmetics render on your client only; portal access opens after payment clears.',
    h1: 'Checkout — Escape from Tarkov Skin Changer & Local Preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Escape from Tarkov HWID Spoofer',
    description:
      'Buy Escape from Tarkov HWID spoofer when BattlEye flagged your PC. Portal guide after checkout—use only for hardware-level restrictions.',
    h1: 'Checkout — Escape from Tarkov HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout Escape from Tarkov Ban Appeal Tool',
    description:
      'Appeal workspace for Escape from Tarkov ban cases. Templates unlock after payment; outcomes still depend on BattlEye and Battlestate review.',
    h1: 'Checkout — Escape from Tarkov Ban Appeal & Case Templates',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Escape from Tarkov Cloud DMA',
    description:
      'Cloud DMA checkout separate from combat tiers. Start the onboarding scan in the buyer portal once your payment completes.',
    h1: 'Checkout — Escape from Tarkov Cloud DMA',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  const entry = PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
  if (!entry?.h1) return entry;
  return { ...entry, h1: sanitizePageH1(entry.h1) };
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return sanitizePageH1(getPageSeoEntry(pathname)?.h1 ?? fallback);
}