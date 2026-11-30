/** Canonical Valorant hero & blog imagery (Supabase seo-media-library / valorant). */
export const VALORANT_SUPABASE_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796040047362-quneyx-img2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796040003213-af0f58-img1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/db96dd6b-75a5-461a-9e6c-183555fd166c/1795711564160-vxhmfg-hwid-spoofer-banner.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/0e8cac87-34a2-43c4-86a8-b81d9b69148b/1794253542440-vy6srs-neon-valorant-aimbot-interface.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/02ab714e-de37-423b-81f2-afd7f7fd8d28/1793455063253-xwjslf-1-2-webp-309350f53434ceeb48bfb1837f8647ba.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/02ab714e-de37-423b-81f2-afd7f7fd8d28/1793455014013-in14n8-2-webp-7f1f09ea0214f5ec9ccb296f8cf86329.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/02ab714e-de37-423b-81f2-afd7f7fd8d28/1793449666887-9n7cly-valorant-esp-archway-showdown.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/valorant/02ab714e-de37-423b-81f2-afd7f7fd8d28/1793449284668-okxp6u-futuristic-valorant-corridor-battle-hud.webp',
] as const;

/** Local hero asset (optional blog/OG pool). */
export const VALORANT_HERO_LOCAL_GAMEPLAY = '/images/hero/valorant-gameplay-shot.png';

/** @deprecated Use VALORANT_SUPABASE_IMAGES — kept for productGallery import name. */
export const VALORANT_HERO_IMAGES = VALORANT_SUPABASE_IMAGES;

/** Pool for blog fallbacks — Supabase only (local paths need prebuilt -{width}.webp). */
export const VALORANT_MEDIA_URLS: readonly string[] = [...VALORANT_SUPABASE_IMAGES];

/** Blog cards & article heroes — stable Valorant screenshot per slug from your Supabase library. */
export function resolveBlogPostImage(slug: string): string {
  return valorantBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — Valorant gameplay & cheat overlay screenshots. */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: VALORANT_SUPABASE_IMAGES[0]!,
    alt: 'Valorant 5v5 gameplay on PC with tactical overlay',
    caption: 'Live server combat',
    captionDesc: 'Valorant duels with ESP and radar tuned for Unrated and Competitive.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[1]!,
    alt: 'Valorant map fight with agent abilities and HUD callouts',
    caption: 'Round control',
    captionDesc: 'Read site pushes and utility before you commit to a fight.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[6]!,
    alt: 'Valorant ESP archway showdown with player boxes',
    caption: 'Player ESP',
    captionDesc: 'Boxes and distance on archway fights—Lite awareness in action.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[7]!,
    alt: 'Valorant corridor battle with futuristic ESP HUD',
    caption: 'Corridor trades',
    captionDesc: 'Low-clutter overlay for tight map angles and retakes.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[4]!,
    alt: 'Valorant cheat overlay on live match screenshot',
    caption: 'Readable overlay',
    captionDesc: 'Team colors and distance filters for long sessions.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[5]!,
    alt: 'Valorant ESP and radar during mid-round rotation',
    caption: 'Radar & rotations',
    captionDesc: '2D radar plus on-screen tags for split-map reads.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[3]!,
    alt: 'Valorant Pro aimbot interface with neon HUD',
    caption: 'Pro aim stack',
    captionDesc: 'Soft aim and smoothing presets from the portal loader.',
  },
  {
    src: VALORANT_SUPABASE_IMAGES[2]!,
    alt: 'Valorant HWID spoofer utility banner',
    caption: 'HWID utility',
    captionDesc: 'Hardware recovery path when Vanguard flags your PC—separate from combat tiers.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = VALORANT_SUPABASE_IMAGES[0]!;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = VALORANT_SUPABASE_IMAGES[6]!;

/** Stable cover per blog slug (cycles Supabase library). */
export function valorantBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % VALORANT_MEDIA_URLS.length;
  return VALORANT_MEDIA_URLS[index]!;
}

/** @deprecated Use valorantBlogImageForSlug */
export function valorantCoverForSlug(slug: string): string {
  return valorantBlogImageForSlug(slug);
}