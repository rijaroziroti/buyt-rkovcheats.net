/**
 * Product & hero screenshots — Valorant gallery (Supabase seo-media-library).
 */

import { VALORANT_SUPABASE_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Unique Valorant shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: VALORANT_SUPABASE_IMAGES[6]!,
    alt: 'Valorant ESP archway showdown with player boxes on PC',
    caption: 'Player ESP',
    captionDesc: 'Track enemies, economy, and trades before you take a duel.',
  },
  {
    id: 'combat',
    src: VALORANT_SUPABASE_IMAGES[3]!,
    alt: 'Valorant Pro aimbot interface with neon overlay during a fight',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, threat lines, and recoil control for close-range trades.',
  },
  {
    id: 'world',
    src: VALORANT_SUPABASE_IMAGES[7]!,
    alt: 'Valorant corridor battle HUD with radar and ESP markers',
    caption: 'Radar & corridor ESP',
    captionDesc: 'Read rotations and nearby threats without leaving your cap.',
  },
  {
    id: 'utility-hwid',
    src: VALORANT_SUPABASE_IMAGES[2]!,
    alt: 'Valorant HWID spoofer utility banner',
    caption: 'HWID recovery',
    captionDesc: 'Portal steps after a Vanguard hardware flag—utility checkout separate from Lite/Pro.',
  },
  {
    id: 'marketing-a',
    src: VALORANT_SUPABASE_IMAGES[0]!,
    alt: 'Valorant 5v5 gameplay screenshot with tactical overlay',
    caption: 'Live queues',
    captionDesc: 'Built for Unrated and Competitive on Windows 10/11.',
  },
  {
    id: 'marketing-b',
    src: VALORANT_SUPABASE_IMAGES[4]!,
    alt: 'Valorant cheat overlay on live gameplay',
    caption: 'Overlay presets',
    captionDesc: 'Conservative defaults you can tune in the buyer portal.',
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
  pro: ['combat', 'awareness', 'world'],
  'hwid-spoofer': ['utility-hwid', 'awareness', 'marketing-a'],
  'cloud-dma': ['world', 'combat', 'marketing-a'],
  ugc: ['marketing-b', 'awareness', 'world'],
  'unlock-all': ['marketing-a', 'world', 'combat'],
};

/** Home / marketing carousel ids — heroSlides on homepage product strip. */
export const HERO_GALLERY_IDS: ProductGalleryId[] = ['marketing-a', 'awareness', 'combat'];

/** Assist-focused slide for combat tools / Pro product marketing (optional fourth slot). */
export const PRODUCT_SCRIPT_PREVIEW = {
  src: VALORANT_SUPABASE_IMAGES[3]!,
  alt: 'Valorant Pro aimbot interface with readable neon HUD',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from one desktop loader after checkout.',
};