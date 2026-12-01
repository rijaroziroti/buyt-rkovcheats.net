export interface PageSeoEntry {
  title: string;
  description: string;
  h1?: string;
}

import { HOME_HERO_H1, PRODUCT_HUB_H1 } from './homeCopy';

/** Strip standalone Hack/Cheat labels after "Escape from Tarkov" in on-page H1s (titles/meta unchanged). */
export function sanitizePageH1(h1: string): string {
  const trimmed = h1.trim();
  if (
    trimmed === HOME_HERO_H1 ||
    trimmed === PRODUCT_HUB_H1 ||
    trimmed.startsWith('Escape from Tarkov — Cheats,') ||
    trimmed.startsWith('Buy Tarkov — Compare') ||
    trimmed.startsWith('Escape from Tarkov Cheats —')
  ) {
    return trimmed.replace(/\s{2,}/g, ' ').trim();
  }

  return h1
    .replace(/^Escape from Tarkov\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=—)/i, 'Escape from Tarkov ')
    .replace(/\bBuy Escape from Tarkov\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Buy Escape from Tarkov ')
    .replace(/\bBack to Escape from Tarkov\s+(?:Hack|Hacks|Cheat|Cheats)\b/gi, 'Back to Escape from Tarkov')
    .replace(/\bEscape from Tarkov\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Escape from Tarkov ')
    .replace(/—\s*Escape from Tarkov\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=&|$)/gi, '— Escape from Tarkov ')
    .replace(/\s+(?:Hack|Hacks|Cheat|Cheats)(?=\s+—)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
