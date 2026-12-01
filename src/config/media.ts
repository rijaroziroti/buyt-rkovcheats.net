/** Canonical Escape from Tarkov hero & blog imagery (Supabase seo-media-library / tarkov). */
export const TARKOV_SUPABASE_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/cca2201a-cc10-4e8d-8111-5846274d9396/1795973876924-bcf76p-i-tried-the-best-tarkov-cheat-2-6-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/cca2201a-cc10-4e8d-8111-5846274d9396/1795973851358-lh7px1-i-tried-the-best-tarkov-cheat-3-12-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/cca2201a-cc10-4e8d-8111-5846274d9396/1795973827871-60cbqf-i-tried-the-best-tarkov-cheat-3-20-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/a9f4c0ff-33ca-4a16-975b-30648c04cb8c/1794650282570-d0xc5g-first-person-warehouse-esp-encounter.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1794424763252-8qceyr-tactical-warehouse-sightline.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794263462907-9g6dw1-voltkeys-eft-cheating-with-best-firmware-and-cheat-jhvvsutx23e-873x491-2m34s.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/c7f7b806-cb3e-4eea-8fa1-eca85c479073/1793620107713-f70bow-levo-escapefromtarkov-2-aimbot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/c7f7b806-cb3e-4eea-8fa1-eca85c479073/1793620106865-4q7gvn-zadeyo-escapefromtarkov-4-misc.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/tarkov/c7f7b806-cb3e-4eea-8fa1-eca85c479073/1793620104474-r45hnh-zadeyo-escapefromtarkov-1-visuals.webp',
] as const;

/** Local hero asset (optional blog/OG pool). */
export const TARKOV_HERO_LOCAL_GAMEPLAY = '/images/hero/tarkov-gameplay-shot.png';

/** @deprecated Use TARKOV_SUPABASE_IMAGES — kept for productGallery import name. */
export const TARKOV_HERO_IMAGES = TARKOV_SUPABASE_IMAGES;

/** Pool for blog fallbacks — Supabase only (local paths need prebuilt -{width}.webp). */
export const TARKOV_MEDIA_URLS: readonly string[] = [...TARKOV_SUPABASE_IMAGES];

/** Blog cards & article heroes — stable Escape from Tarkov screenshot per slug from your Supabase library. */
export function resolveBlogPostImage(slug: string): string {
  return tarkovBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — all nine Supabase Escape from Tarkov screenshots. */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: TARKOV_SUPABASE_IMAGES[3]!,
    alt: 'First-person warehouse firefight with Escape from Tarkov ESP markers',
    caption: 'Warehouse ESP',
    captionDesc: 'See contacts before you swing on Factory and reserve loot runs.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[4]!,
    alt: 'Tactical warehouse sightlines in Escape from Tarkov with overlay callouts',
    caption: 'Sightline reads',
    captionDesc: 'Hold angles knowing who is pushing the far aisle.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[1]!,
    alt: 'Escape from Tarkov Lite ESP boxes on an outdoor raid screenshot',
    caption: 'Outdoor awareness',
    captionDesc: 'Distance caps and team colors for mixed PMC and Scav raids.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[0]!,
    alt: 'Escape from Tarkov cheat overlay during a mid-raid firefight on PC',
    caption: 'Live raid overlay',
    captionDesc: 'ESP and radar stack for matchmaking queues on Windows.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[2]!,
    alt: 'Escape from Tarkov overlay during a close-range engagement',
    caption: 'Close fights',
    captionDesc: 'Pair Lite reads with Pro aim help when trades get messy.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[8]!,
    alt: 'Escape from Tarkov player ESP and visuals overlay on a live raid screenshot',
    caption: 'Lite visuals',
    captionDesc: 'Player boxes, distance, and HUD tags tuned for long PMC sessions.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[6]!,
    alt: 'Escape from Tarkov aimbot menu with FOV and smoothing on PC',
    caption: 'Pro aimbot',
    captionDesc: 'Soft aim, bone priority, and recoil profiles from the portal loader.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[7]!,
    alt: 'Escape from Tarkov misc cheat modules on the desktop loader',
    caption: 'Portal modules',
    captionDesc: 'Toggle ESP, radar, and assist tools from one loader UI.',
  },
  {
    src: TARKOV_SUPABASE_IMAGES[5]!,
    alt: 'Escape from Tarkov external loader running on PC with gameplay preview',
    caption: 'Loader in action',
    captionDesc: 'External overlay on top of live Tarkov—status-checked after every patch.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = HERO_CAROUSEL_SLIDES[0]!.src;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = TARKOV_SUPABASE_IMAGES[3]!;

/** Stable cover per blog slug (cycles Supabase library). */
export function tarkovBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % TARKOV_MEDIA_URLS.length;
  return TARKOV_MEDIA_URLS[index]!;
}

/** @deprecated Use tarkovBlogImageForSlug */
export function tarkovCoverForSlug(slug: string): string {
  return tarkovBlogImageForSlug(slug);
}