import fs from 'node:fs';
import path from 'node:path';

const postsPath = path.join(process.cwd(), 'src/data/blog/posts.ts');
let s = fs.readFileSync(postsPath, 'utf8');

const reps = [
  [
    'Escape from Tarkov loader vs fake code lists: what works on live sessions',
    'Fake code lists vs a real loader — what works on live servers',
  ],
  [
    'From practice commands to live Escape from Tarkov ESP & aimbot',
    'Outgrowing offline practice? When to add ESP or aim help',
  ],
  [
    'How to get Escape from Tarkov hacks working after checkout',
    'Getting your loader running after checkout',
  ],
  [
    'Cheat features by product: ESP, aimbot, recoil control macros & skins',
    'What ships on Lite, Pro, and utilities',
  ],
  [
    'Private loader vs debug commands on live sessions',
    'Private loader vs debug tricks on live servers',
  ],
  [
    'Buy Escape from Tarkov Lite vs Pro: which access level to purchase',
    'Lite vs Pro — which access level to buy',
  ],
  [
    'Buy Escape from Tarkov Pro aimbot and recoil control macros',
    'Pro aimbot and recoil macros — what you pay for',
  ],
  [
    'Buy Escape from Tarkov ESP & radar: Lite setup after purchase',
    'Lite ESP and radar — setup after purchase',
  ],
  ['Buy Escape from Tarkov FOV hack with ESP awareness (Lite+)', 'FOV tweaks on Lite without trashing your aim'],
  ['Buy Escape from Tarkov Skin preview / Unlock All utility', 'Skin preview / Unlock All — cosmetic checkout only'],
  ['Buy Escape from Tarkov HWID Spoofer after a ban', 'HWID spoofer after a hardware ban'],
  ['Checkout buy guide: features, pricing, and access (2026)', 'Checkout guide: tiers, prices, and portal access (2026)'],
  ['Buy Pro aimbot target priority & player profiles', 'Target priority and per-gun profiles on Pro'],
  ['Buy external Escape from Tarkov hacks: safer loader delivery', 'External loader delivery — what you are buying'],
  ['Buy stream-proof Escape from Tarkov hacks for creators', 'Stream-proof overlays for creators'],
  ['Escape from Tarkov ESP explained: players, ring, and loot', 'Player ESP explained: boxes, radar, and loot'],
  ['Escape from Tarkov loot ESP and spawn timers for PMC and Scav raids', 'Loot ESP and timers — PMC vs Scav presets'],
  ['Escape from Tarkov modes glossary — raid, PMC raid & Public', 'Raid modes — PMC, Scav, offline, and what modules fit'],
  ['Can you get banned for cheating in Escape from Tarkov?', 'Can you get banned? BattlEye, reports, and realism'],
  ['How to compare Escape from Tarkov cheats before you buy', 'How to compare cheat shops before checkout'],
  [
    'Escape from Tarkov script: features, smoothing and limits after purchase',
    'Aimbot smoothing and limits after you buy Pro',
  ],
  [
    'Escape from Tarkov cheats list: Lite vs Pro features, prices and status',
    'Cheats list — Lite vs Pro, prices, and status',
  ],
  ['Security errors vs buying account recovery recovery / HWID help', 'BattlEye errors vs HWID tools and ban appeals'],
  ['game patch day checklist before checkout', 'Patch-day checklist before you load the loader'],
];

for (const [from, to] of reps) {
  s = s.split(from).join(to);
}

fs.writeFileSync(postsPath, s, 'utf8');
console.log('Updated blog post titles in posts.ts');