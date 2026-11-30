export interface PageSeoEntry {
  title: string;
  description: string;
  h1?: string;
}

/** Strip standalone Hack/Cheat labels after "Valorant" in on-page H1s (titles/meta unchanged). */
export function sanitizePageH1(h1: string): string {
  return h1
    .replace(/^Valorant\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=—)/i, 'Valorant ')
    .replace(/\bBuy Valorant\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Buy Valorant ')
    .replace(/\bBack to Valorant\s+(?:Hack|Hacks|Cheat|Cheats)\b/gi, 'Back to Valorant')
    .replace(/\bValorant\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Valorant ')
    .replace(/—\s*Valorant\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=&|$)/gi, '— Valorant ')
    .replace(/\s+(?:Hack|Hacks|Cheat|Cheats)(?=\s+—)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
