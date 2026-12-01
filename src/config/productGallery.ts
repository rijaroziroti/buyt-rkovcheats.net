/**
 * Product & hero screenshots — Escape from Tarkov gallery (Supabase seo-media-library).
 */

import { TARKOV_SUPABASE_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Unique Escape from Tarkov shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: TARKOV_SUPABASE_IMAGES[8]!,
    alt: 'Escape from Tarkov player ESP and visuals overlay on PC',
    caption: 'Player ESP',
    captionDesc: 'Boxes, bones, and loot tags before you commit to a fight.',
  },
  {
    id: 'combat',
    src: TARKOV_SUPABASE_IMAGES[6]!,
    alt: 'Escape from Tarkov Pro aimbot settings with FOV and smoothing',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, target priority, and recoil macros for trades.',
  },
  {
    id: 'world',
    src: TARKOV_SUPABASE_IMAGES[4]!,
    alt: 'Tactical warehouse sightlines with Escape from Tarkov ESP callouts',
    caption: 'Warehouse reads',
    captionDesc: 'Hold lanes and flanks with radar plus on-screen tags.',
  },
  {
    id: 'utility-hwid',
    src: TARKOV_SUPABASE_IMAGES[5]!,
    alt: 'Escape from Tarkov external loader and desktop cheat UI',
    caption: 'Loader UI',
    captionDesc: 'Portal download and module toggles—check status before you queue.',
  },
  {
    id: 'marketing-a',
    src: TARKOV_SUPABASE_IMAGES[0]!,
    alt: 'Escape from Tarkov raid gameplay with cheat overlay on PC',
    caption: 'Live queues',
    captionDesc: 'Built for PMC raids and Scav runs on Windows 10/11.',
  },
  {
    id: 'marketing-b',
    src: TARKOV_SUPABASE_IMAGES[1]!,
    alt: 'Escape from Tarkov ESP during an outdoor raid engagement',
    caption: 'Awareness presets',
    captionDesc: 'Conservative defaults you can tune in the buyer portal.',
  },
  {
    id: 'marketing-c',
    src: TARKOV_SUPABASE_IMAGES[2]!,
    alt: 'Escape from Tarkov overlay during close-range combat',
    caption: 'Close-range stack',
    captionDesc: 'Lite ESP plus optional Pro aim help when fights collapse.',
  },
];

export type ProductGalleryId = (typeof PRODUCT_GALLERY_SLIDES)[number]['id'];

const slideById = new Map(PRODUCT_GALLERY_SLIDES.map((s) => [s.id, s]));

/** Pick slides by id; skips unknown ids and dedupes by src (no repeated image on one page). */
export function resolveProductGallery(ids: ProductGalleryId[]): GallerySlideConfig[] {
  const seen = new Set<string>();
  const out: GallerySlideConfig[] = [];
  for (const id of ids) {
    const slide = slideById.get(id);
    if (!slide || seen.has(slide.src)) continue;
    seen.add(slide.src);
    out.push(slide);
  }
  return out;
}

/** Default triple for product pages (unique order per tier). */
export const PRODUCT_GALLERY_BY_TIER: Record<string, ProductGalleryId[]> = {
  lite: ['awareness', 'world', 'marketing-b'],
  pro: ['combat', 'awareness', 'marketing-c'],
  'hwid-spoofer': ['utility-hwid', 'awareness', 'marketing-a'],
  'cloud-dma': ['world', 'combat', 'marketing-a'],
  ugc: ['marketing-b', 'awareness', 'world'],
  'unlock-all': ['marketing-a', 'world', 'combat'],
};

/** Home / marketing carousel ids — heroSlides on homepage product strip. */
export const HERO_GALLERY_IDS: ProductGalleryId[] = ['marketing-a', 'awareness', 'combat', 'world'];

/** Assist-focused slide for combat tools / Pro product marketing (optional fourth slot). */
export const PRODUCT_SCRIPT_PREVIEW = {
  src: TARKOV_SUPABASE_IMAGES[6]!,
  alt: 'Escape from Tarkov Pro aimbot interface with readable HUD',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from one desktop loader after checkout.',
};