/**
 * Unique titles/descriptions per route (Valorant–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';
import { sanitizePageH1 } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Valorant Hacks 2026 | ESP, Aimbot & Radar PC',
    description:
      'Buy Valorant hacks on PC: ESP, wallhack, 2D radar, and Pro soft aim. Compare Lite vs Pro, read live. Bookmark for the next Valorant patch day.',
    h1: HOME_HERO_H1,
  },
  '/products/valorant-hacks/': {
    title: 'Buy Valorant Hacks | Compare Lite & Pro 2026',
    description:
      'Shop Valorant hacks: Lite ESP, Pro aimbot, HWID spoofer, and skin utilities on one hub. See modules, live. Step-by-step help after partner checkout.',
    h1: 'Buy Valorant Hacks — Compare Lite ESP & Pro Aimbot',
  },
  '/products/valorant-hacks/lite/': {
    title: 'Valorant ESP & Wallhack | Lite Radar Hack',
    description:
      'Valorant Lite: player ESP, wallhack boxes, health bars, utility tags, and 2D radar for Unrated. Check. Local skin preview—cosmetics never sync live.',
    h1: 'Buy Valorant ESP — Wallhack, 2D Radar & Player Boxes',
  },
  '/products/valorant-hacks/pro/': {
    title: 'Valorant Aimbot & ESP | Pro Soft Aim Hack',
    description:
      'Valorant Pro adds soft aim, triggerbot, and recoil help on top of full Lite ESP. Built for Competitive. Local skin preview—cosmetics never sync live.',
    h1: 'Buy Valorant Aimbot — Soft Aim, Triggerbot & Full ESP',
  },
  '/products/valorant-hacks/hwid-spoofer/': {
    title: 'Valorant HWID Spoofer | Fix Vanguard HWID Ban',
    description:
      'Hardware flagged after a Vanguard ban? Valorant HWID spoofer with portal steps for Windows 10/11—not for account-only. Vanguard-aware buyer notes.',
    h1: 'Valorant HWID Spoofer — Vanguard Hardware Ban Fix',
  },
  '/products/valorant-hacks/ugc/': {
    title: 'Valorant Ban Appeal Tool | Case Templates',
    description:
      'Organize Valorant ban appeals with templates and case notes. Helps you file evidence; outcomes still. Ethernet beats Wi‑Fi jitter for long sessions.',
    h1: 'Valorant Ban Appeals — Appeal Templates & Case Tracking',
  },
  '/products/valorant-hacks/unlock-all/': {
    title: 'Valorant Skin Changer | Local Gun Preview',
    description:
      'Preview Valorant skins and gun buddies on your client only. Teammates see real loadouts. Standalone. Star ratings from verified Valorant buyers.',
    h1: 'Valorant Skin Changer — Local Loadout & Gun Buddy Preview',
  },
  '/products/valorant-hacks/cloud-dma/': {
    title: 'Valorant DMA Cheats | Cloud Hardware Path',
    description:
      'Valorant Cloud DMA: remote hardware onboarding apart from Lite/Pro. Run the compatibility scan, then. Radar, ESP, and aim modules in plain English.',
    h1: 'Valorant DMA Cheats — Cloud Radar & ESP Setup',
  },
  '/products/valorant-hacks/utilities/': {
    title: 'Valorant Cheat Utilities | Spoofer & Skins',
    description:
      'Compare Valorant HWID spoofer, ban appeals, skin preview, and Cloud DMA utilities. Pick the tool that. Support tickets welcome if setup fails.',
    h1: 'Valorant Cheat Utilities — HWID Spoofer, Appeals & Skins',
  },
  '/blog/': {
    title: 'Valorant Hack Guides | Loader & ESP Setup',
    description:
      'Valorant loader setup, Lite vs Pro picks, Vanguard patch notes, aim tuning, and ban-risk guides for. Honest ban-risk notes for official queues.',
    h1: 'Valorant Hack Guides — Loader, ESP & Aimbot Setup',
  },
  '/forum/': {
    title: 'Valorant Cheat Forum | ESP & Aimbot Talk',
    description:
      'Buyer threads on Valorant ESP, aim smoothing, tier picks, and loader errors after patches. Community. New here? Start at the Valorant hacks hub.',
    h1: 'Valorant Cheat Forum — ESP, Aimbot & Loader Talk',
  },
  '/reviews/': {
    title: 'Valorant Hacks Reviews | Buyer Ratings',
    description:
      'Real ratings for Valorant Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup. New here? Start at the Valorant hacks hub.',
    h1: 'Valorant Hacks Reviews — Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'Valorant Cheats FAQ | Vanguard & Loader',
    description:
      'Answers on Valorant ban risk, Vanguard, Lite vs Pro, HWID tools, and post-checkout loader access. Read before you buy on hacksvalorant.net.',
    h1: 'Valorant Cheats FAQ — Vanguard Bans, Loader & Tiers',
  },
  '/terms/': {
    title: 'Valorant Hacks Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for Valorant cheat purchases on hacksvalorant.net.. Tune presets before your first ranked game.',
    h1: 'Terms of Sale — Valorant Cheat Licenses',
  },
  '/about/': {
    title: 'About hacksvalorant.net | Valorant PC Store',
    description:
      'Who runs hacksvalorant.net, how we publish patch status for Valorant loaders, and where buyers get ESP and aimbot setup help. See hacksvalorant.net.',
    h1: 'About hacksvalorant.net — Valorant Hacks & Live ESP Status',
  },
  '/brand/': {
    title: 'hacksvalorant.net Brand Kit | Logos & Links',
    description:
      'Official Valorant Hacks logos, canonical URLs, anchor text rules, and pillar guides for reviewers, affiliates, and. Vanguard-aware buyer notes.',
    h1: 'Brand Kit — Link to hacksvalorant.net',
  },
  '/support/': {
    title: 'Valorant Loader Support | Fix Setup Errors',
    description:
      'Open a ticket with order ID, Windows build, and Vanguard errors. Loader delivery, HWID help, and. Hub pricing, status, and setup in one place.',
    h1: 'Valorant Hack Support — Loader & Vanguard Setup Help',
  },
  '/status/': {
    title: 'Valorant Cheat Status | ESP Online Now?',
    description:
      'Live status for Valorant ESP, aimbot, and utilities after game or Vanguard patches. Wait for green before official. Free forum thread—join in.',
    h1: 'Valorant Cheat Status — ESP & Aimbot Online Today?',
  },
  '/privacy/': {
    title: 'Privacy Policy | hacksvalorant.net',
    description:
      'How hacksvalorant.net handles cookies, analytics, support tickets, and checkout partner data—and what. Appeal templates stay in the UGC utility tier.',
    h1: 'Privacy Policy — Data on hacksvalorant.net',
  },
  '/404/': {
    title: 'Page Not Found | hacksvalorant.net',
    description:
      'This hacksvalorant.net URL is gone or moved. Head home for Valorant hacks, live ESP status, loader. Radar, ESP, and aim modules in plain English.',
    h1: 'Page Not Found — Back to Valorant Hacks',
  },
  '/go/valorant/': {
    title: 'Checkout Valorant Hacks | Lite or Pro',
    description:
      'Secure checkout for Valorant Lite and Pro. Payment unlocks the buyer portal, loader download, and. Appeal templates stay in the UGC utility tier.',
    h1: 'Checkout — Valorant Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout Valorant Skin Changer',
    description:
      'Pay for Valorant skin preview utilities. Cosmetics render on your client only; portal access opens after. Read the free hacksvalorant.net guide.',
    h1: 'Checkout — Valorant Skin Changer & Local Preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Valorant HWID Spoofer',
    description:
      'Buy Valorant HWID spoofer when Vanguard flagged your PC. Portal guide after checkout—use only for. External loader workflow explained clearly.',
    h1: 'Checkout — Valorant HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout Valorant Ban Appeal Tool',
    description:
      'Appeal workspace for Valorant ban cases. Templates unlock after payment; outcomes still depend on Vanguard and Riot. No undetected promises here.',
    h1: 'Checkout — Valorant Ban Appeal & Case Templates',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Valorant Cloud DMA',
    description:
      'Cloud DMA checkout separate from combat tiers. Start the onboarding scan in the buyer portal once your. Compare ESP modules before you pay today.',
    h1: 'Checkout — Valorant Cloud DMA',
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