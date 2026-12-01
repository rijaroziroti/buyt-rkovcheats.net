/**
 * Applies unique title + description (title ≤60, description ≤150) to pageSeo*.ts
 * Run: node scripts/regenerate-all-seo-meta.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {Record<string, { title: string; description: string }>} */
const META = {
  '/': {
    title: 'Escape from Tarkov Hacks 2026 | Loot ESP, Aimbot PC',
    description:
      'Buy Escape from Tarkov hacks on PC: ESP, wallhack, 2D radar, and Pro soft aim. Compare Lite vs Pro, read live BattlEye status, then loader setup.',
  },
  '/404/': {
    title: 'Page Not Found | buytarkovcheats.net',
    description:
      'This buytarkovcheats.net URL is gone or moved. Head home for Escape from Tarkov hacks, live ESP status, loader guides, or support.',
  },
  '/about/': {
    title: 'About buytarkovcheats.net | Escape from Tarkov PC Store',
    description:
      'Who runs buytarkovcheats.net, how we publish patch status for Escape from Tarkov loaders, and where buyers get ESP and aimbot setup help on Windows.',
  },
  '/products/tarkov-hacks/': {
    title: 'Buy Escape from Tarkov Hacks | Compare Lite & Pro 2026',
    description:
      'Shop Tarkov hacks: Lite ESP, Pro aimbot, HWID spoofer, and skin utilities on one hub. See live status, module lists, and prices before checkout.',
  },
  '/products/tarkov-hacks/lite/': {
    title: 'Escape from Tarkov ESP & Wallhack | Lite Radar Hack',
    description:
      'Escape from Tarkov Lite: player ESP, wallhack boxes, health bars, utility tags, and 2D radar for online raid. Check live status before you buy.',
  },
  '/products/tarkov-hacks/pro/': {
    title: 'Escape from Tarkov Aimbot & ESP | Pro Soft Aim Hack',
    description:
      'Escape from Tarkov Pro adds soft aim, triggerbot, and recoil help on top of full Lite ESP. Built for PMC and Scav raids—verify status first.',
  },
  '/products/tarkov-hacks/hwid-spoofer/': {
    title: 'Escape from Tarkov HWID Spoofer | Fix BattlEye HWID Ban',
    description:
      'Hardware flagged after a BattlEye ban? Escape from Tarkov HWID spoofer with portal steps for Windows 10/11—not for account-only restrictions.',
  },
  '/products/tarkov-hacks/ugc/': {
    title: 'Escape from Tarkov Ban Appeal Tool | Case Templates',
    description:
      'Organize Tarkov ban appeals with templates and case notes. File evidence faster—outcomes still depend on Battlestate and BattlEye.',
  },
  '/products/tarkov-hacks/unlock-all/': {
    title: 'Escape from Tarkov Skin Changer | Local Gun Preview',
    description:
      'Preview Escape from Tarkov skins and gun buddies on your client only. Teammates see real loadouts. Standalone cosmetic checkout from the hub.',
  },
  '/products/tarkov-hacks/cloud-dma/': {
    title: 'Escape from Tarkov DMA Cheats | Cloud Hardware Path',
    description:
      'Escape from Tarkov Cloud DMA: remote hardware onboarding apart from Lite/Pro. Run the compatibility scan, then follow portal setup on Windows PC.',
  },
  '/products/tarkov-hacks/utilities/': {
    title: 'Escape from Tarkov Cheat Utilities | Spoofer & Skins',
    description:
      'Compare Escape from Tarkov HWID spoofer, ban appeals, skin preview, and Cloud DMA utilities. Pick the tool that matches your PC or cosmetic goal.',
  },
  '/blog/': {
    title: 'Escape from Tarkov Hack Guides | Loader & ESP Setup',
    description:
      'Escape from Tarkov loader setup, Lite vs Pro picks, BattlEye patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
  },
  '/forum/': {
    title: 'Escape from Tarkov Cheat Forum | ESP & Aimbot Talk',
    description:
      'Buyer threads on Escape from Tarkov ESP, aim smoothing, tier picks, and loader errors after patches. Community tips—not official Battlestate support.',
  },
  '/reviews/': {
    title: 'Escape from Tarkov Hacks Reviews | Buyer Ratings',
    description:
      'Real ratings for Escape from Tarkov Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
  },
  '/faq/': {
    title: 'Escape from Tarkov Cheats FAQ | BattlEye & Loader',
    description:
      'Answers on Tarkov ban risk, BattlEye, Lite vs Pro, HWID tools, and loader access after checkout. Read before you buy on buytarkovcheats.net.',
  },
  '/terms/': {
    title: 'Escape from Tarkov Hacks Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for Escape from Tarkov cheat purchases on buytarkovcheats.net. Read before you complete checkout.',
  },
  '/brand/': {
    title: 'buytarkovcheats.net Brand Kit | Logos & Links',
    description:
      'Official Escape from Tarkov Hacks logos, canonical URLs, anchor text rules, and pillar guides for reviewers, affiliates, and partners citing us.',
  },
  '/support/': {
    title: 'Escape from Tarkov Loader Support | Fix Setup Errors',
    description:
      'Open a ticket with order ID, Windows build, and BattlEye errors. Loader delivery, HWID help, and checkout questions for Escape from Tarkov buyers.',
  },
  '/status/': {
    title: 'Escape from Tarkov Cheat Status | ESP Online Now?',
    description:
      'Live status for Escape from Tarkov ESP, aimbot, and utilities after game or BattlEye patches. Wait for green before official matchmaking on PC.',
  },
  '/privacy/': {
    title: 'Privacy Policy | buytarkovcheats.net',
    description:
      'How buytarkovcheats.net handles cookies, analytics, support tickets, and checkout partner data—and what we never store on this domain.',
  },
  '/go/tarkov/': {
    title: 'Checkout Escape from Tarkov Hacks | Lite or Pro',
    description:
      'Secure checkout for Escape from Tarkov Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows PC.',
  },
  '/go/skin-changer/': {
    title: 'Checkout Escape from Tarkov Skin Changer',
    description:
      'Pay for Escape from Tarkov skin preview utilities. Cosmetics render on your client only; portal access opens after payment clears.',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Escape from Tarkov HWID Spoofer',
    description:
      'Buy Escape from Tarkov HWID spoofer when BattlEye flagged your PC. Portal guide after checkout—use only for hardware-level restrictions.',
  },
  '/go/ugc/': {
    title: 'Checkout Escape from Tarkov Ban Appeal Tool',
    description:
      'Appeal workspace for Escape from Tarkov ban cases. Templates unlock after payment; outcomes still depend on BattlEye and Battlestate review.',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Escape from Tarkov Cloud DMA',
    description:
      'Cloud DMA checkout separate from combat tiers. Start the onboarding scan in the buyer portal once your payment completes.',
  },
};

const BLOG = {
  'cheat-codes': {
    title: 'Escape from Tarkov Cheat Codes vs Loader | Live Queues',
    description:
      'Custom lobby codes are not online raid wallhacks. See what Escape from Tarkov ESP loaders run in live matchmaking and when Lite makes sense on PC.',
  },
  'client-tips': {
    title: 'Escape from Tarkov Range to online raid | Practice Guide',
    description:
      'Move from the shooting range to live Escape from Tarkov with ESP and aim help. What changes on real servers and which hack tier fits how you play.',
  },
  'use-codes': {
    title: 'Escape from Tarkov Loader Setup | After Checkout',
    description:
      'Download the portal loader, import presets, test in the shooting range, then enter a raid. Step-by-step Escape from Tarkov hack setup after you pay.',
  },
  features: {
    title: 'Escape from Tarkov Hack Features | Lite & Pro List',
    description:
      'Map ESP, radar, soft aim, and utilities to Escape from Tarkov Lite, Pro, and standalone tools. Know what each checkout tier unlocks on PC.',
  },
  'console-cmds': {
    title: 'Escape from Tarkov Debug vs Live Wallhack | PC Guide',
    description:
      'Practice Range tweaks are not PMC raid wallhacks. Compare scope, BattlEye risk, and loader paths for Escape from Tarkov on Windows.',
  },
  'lite-vs-pro': {
    title: 'Escape from Tarkov Lite vs Pro | Which Hack to Buy',
    description:
      'Lite is ESP and radar only. Pro adds soft aim and triggerbot. Side-by-side Escape from Tarkov modules and honest queue fit before checkout.',
  },
  script: {
    title: 'Escape from Tarkov Soft Aim Settings | Pro Triggerbot',
    description:
      'Tune smoothing, FOV, and triggerbot on Escape from Tarkov Pro. Cut through no-recoil hype and set aim that still looks natural in online raid.',
  },
  esp: {
    title: 'Escape from Tarkov Map Hack | ESP Boxes & Radar',
    description:
      'Escape from Tarkov map hack means player ESP plus 2D radar: boxes, health, and distance caps. Lite-focused tuning for online raid on Windows PC.',
  },
  fov: {
    title: 'Escape from Tarkov FOV Hack | Wider View + ESP',
    description:
      'Widen FOV on Escape from Tarkov Lite or Pro without breaking your aim feel. Pair with ESP in open fights—avoid extreme values that look off.',
  },
  skins: {
    title: 'Escape from Tarkov Skin Changer Guide | Local Preview',
    description:
      'Local weapon skin and buddy preview on your client. Teammates keep real inventories. Cosmetic utility checkout apart from combat tiers.',
  },
  'security-patch': {
    title: 'Escape from Tarkov Patch Day | BattlEye Loader Status',
    description:
      'After Escape from Tarkov or BattlEye updates: check status, grab a fresh loader, and skip undetected ads until the build note is stable and green.',
  },
  hwid: {
    title: 'Escape from Tarkov HWID Spoofer | After BattlEye Ban',
    description:
      'New account dies on one PC only? Hardware may be flagged. Spoof steps, restore points, and when ban appeals beat another purchase.',
  },
  'buy-guide': {
    title: 'How to Buy Escape from Tarkov Hacks | 2026 Checkout',
    description:
      'Pick Lite or Pro, pay on partner checkout, open the buyer portal for loader and configs. Status checks and pricing tips included.',
  },
  bones: {
    title: 'Escape from Tarkov Aimbot Bones | Head vs Body',
    description:
      'Head vs body priority and gun profiles on Escape from Tarkov Pro. Example settings for online raid without looking robotic on killcam.',
  },
  'security-error': {
    title: 'BattlEye Failed to Initialize | Escape from Tarkov Fix',
    description:
      'BattlEye startup errors are often broken installs—not instant bans. Repair steps before you buy HWID tools or appeal help.',
  },
  external: {
    title: 'External vs Internal Escape from Tarkov Cheats',
    description:
      'Why buytarkovcheats.net uses an external loader, how overlays attach, and how portal updates differ from injected Escape from Tarkov DLL cheats.',
  },
  'stream-proof': {
    title: 'Stream-Proof Escape from Tarkov ESP | OBS Checklist',
    description:
      'Hide Escape from Tarkov ESP from OBS and Discord capture before you stream. Quick record-and-review workflow for Lite and Pro on Windows.',
  },
  'tarkov-esp-explained': {
    title: 'Escape from Tarkov Player ESP | Wallhack Explained',
    description:
      'Boxes, distance, health, and skeleton ESP in raid Escape from Tarkov. Which Lite and Pro presets to load before your first live queue.',
  },
  'tarkov-loot-esp': {
    title: 'Escape from Tarkov Loot ESP | Containers & Items',
    description:
      'Loot, extract, and weapon ESP filters for PMC and Scav raids. Keep Tarkov container highlights readable without HUD clutter on PC.',
  },
  'tarkov-modes-guide': {
    title: 'Escape from Tarkov Modes Guide | PMC & Scav Raids',
    description:
      'How PMC, Scav, offline, and the shooting range map to Tarkov hack modules. Search terms vs product labels on buytarkovcheats.net.',
  },
  'ban-risk-official': {
    title: 'Escape from Tarkov Ban Risk | BattlEye & Reports',
    description:
      'BattlEye, player reports, and patch-day risk in official Escape from Tarkov matchmaking. What buyers should expect—no undetected promises.',
  },
  'compare-tarkov-hacks': {
    title: 'Best Escape from Tarkov Hacks 2026 | Compare Prices',
    description:
      'Best Escape from Tarkov hacks 2026: Lite vs Pro modules, real hub prices, status workflow, and support paths before you checkout on PC.',
  },
  'script-limits': {
    title: 'Escape from Tarkov Aimbot Limits | FOV & Smoothing',
    description:
      'FOV circles, smoothing caps, and hotkeys on Escape from Tarkov Pro. Why rage aim burns accounts—and how to test safely in the shooting range.',
  },
  'tarkov-hacks-features': {
    title: 'Escape from Tarkov Cheats List 2026 | All Modules',
    description:
      'Full Escape from Tarkov cheats list: Lite vs Pro ESP, aimbot stacks, pricing, status workflow, and links to ban risk and loader setup.',
  },
};

for (const [slug, meta] of Object.entries(BLOG)) {
  META[`/blog/${slug}/`] = meta;
}

const FORUM = {
  'admin-official': {
    title: 'Escape from Tarkov Hacks on Live Servers? | Forum',
    description:
      'Live Escape from Tarkov matchmaking needs the external loader—not dev codes. Test ESP in the shooting range when buytarkovcheats.net status is green.',
  },
  'after-patch': {
    title: 'After a Escape from Tarkov Patch | ESP Checklist',
    description:
      'Post-patch Tarkov routine: status banner, new loader, shooting-range ESP check, then online raids. Skip yellow builds on BattlEye patch days.',
  },
  'aim-smooth': {
    title: 'Escape from Tarkov Aimbot Smoothing | How It Feels',
    description:
      'How smoothing and FOV circles change Pro aim assist in Escape from Tarkov. Conservative tuning tips for natural-looking raid fights.',
  },
  'aim-smoothing-start': {
    title: 'Starter Escape from Tarkov Aim Smoothing | Forum',
    description:
      'High smoothing, tight FOV, one gun in the shooting range—natural Pro defaults before you queue Escape from Tarkov online raids.',
  },
  'tarkov-account-security': {
    title: 'Escape from Tarkov Account Security Tips | Forum',
    description:
      'Avoid shady downloads and leaked portal logins. Account safety habits for Escape from Tarkov players using external loaders on Windows.',
  },
  'tarkov-minimal-overlay': {
    title: 'Minimal Escape from Tarkov ESP in Scav run | Forum',
    description:
      'Player ESP only, radar off for short queues—lighter Escape from Tarkov overlay when you trust audio in fast online raid or Scav run sessions.',
  },
  'tarkov-radar-tip': {
    title: 'Escape from Tarkov Radar Hack Settings | online raid',
    description:
      'Smaller radar dots and lower refresh for Escape from Tarkov online raid. Pair 2D radar with audio instead of maxed ESP noise.',
  },
  'tarkov-tool-features-discussion': {
    title: 'Compare Escape from Tarkov Hack Shops | Forum',
    description:
      'Compatibility, updates, support, or module lists—what Escape from Tarkov buyers check when comparing ESP and aimbot storefronts.',
  },
  'tarkov-patch-tool-compatibility': {
    title: 'Escape from Tarkov Patch Broke Hacks? | Forum',
    description:
      'Do Escape from Tarkov updates break ESP and aimbot builds? Wait for portal builds and green status before you queue official matchmaking.',
  },
  'audio-vs-esp': {
    title: 'Escape from Tarkov ESP vs Sound | Forum Debate',
    description:
      'Do not mute footsteps for radar-only habits. Escape from Tarkov players say audio plus ESP beats wallhack-only awareness in duels.',
  },
  'backup-before-update': {
    title: 'Back Up Escape from Tarkov Presets | Windows Patch',
    description:
      'Export Escape from Tarkov portal configs before Windows or game patches wipe custom ESP and aimbot profiles on your gaming PC.',
  },
  'beginner-mistakes': {
    title: 'Escape from Tarkov Beginner Mistakes | Forum',
    description:
      'New Escape from Tarkov players overload overlays and queue types. Community advice before you add ESP or aim help to online raid grind.',
  },
  'best-tarkov-maps-for-beginners': {
    title: 'Best Escape from Tarkov Maps for New Players',
    description:
      'Customs, Interchange, or Woods first? New Tarkov players discuss map paths before buying ESP on buytarkovcheats.net.',
  },
  'budget-weapons': {
    title: 'Budget Escape from Tarkov Loadouts | online raid Tips',
    description:
      'Cheap buy routes that still win raid fights. Economy talk for players pairing Lite ESP with smart Escape from Tarkov weapon choices.',
  },
  'camo-local-only': {
    title: 'Escape from Tarkov Skin Preview Visible? | Forum',
    description:
      'Skin previews are local only in Escape from Tarkov—teammates see default guns. Know cosmetic limits before you clip or stream.',
  },
  'cave-night-colors': {
    title: 'Escape from Tarkov ESP Colors on Dark Maps',
    description:
      'Soft cyan boxes and amber loot pings for low-light Escape from Tarkov maps—readable ESP without bloom on night site fights.',
  },
  'cave-preset': {
    title: 'PMC raid vs online raid ESP Presets',
    description:
      'Separate Escape from Tarkov ESP presets for PMC and Scav raids—tighter boxes in online raid, wider radar for chaotic online raid lobbies.',
  },
  'chargeback-warning': {
    title: 'Escape from Tarkov Portal Locked After Chargeback',
    description:
      'Disputing Escape from Tarkov hack payment can lock the portal. Email support with proof before your bank chargeback goes through.',
  },
  'choose-tier': {
    title: 'Pick Escape from Tarkov Lite or Pro | Forum',
    description:
      'Match Escape from Tarkov hack modules to your queues—ESP-only Lite or aimbot Pro. Compare features on the hub, then use secure checkout.',
  },
  'cloud-dma-question': {
    title: 'Escape from Tarkov Cloud DMA vs Lite | Forum',
    description:
      'Cloud DMA is hardware onboarding—not a replacement for Lite ESP or Pro aimbot. Read both Escape from Tarkov product pages before you buy.',
  },
  'discord-ticket-speed': {
    title: 'Faster Escape from Tarkov Support Tickets | Forum',
    description:
      'Include order email, Windows build, and exact loader errors for faster Escape from Tarkov hack support replies on buytarkovcheats.net.',
  },
  'dual-monitor-overlay': {
    title: 'Escape from Tarkov ESP Offset Dual Monitors',
    description:
      'Fix misaligned Escape from Tarkov ESP when Windows scaling or wrong GPU output shifts overlays on dual-monitor Windows setups.',
  },
  'duo-comms-overlay': {
    title: 'Escape from Tarkov Callouts vs Radar Colors',
    description:
      'Sync duo callouts with radar color keys so north/south comms match your Escape from Tarkov ESP minimap overlay in online raid stacks.',
  },
  'esp-include': {
    title: 'Escape from Tarkov Lite ESP Modules | Forum',
    description:
      'Boxes, spike timers, radar, and distance labels on Escape from Tarkov Lite—what buyers get before ESP checkout and first online raid.',
  },
  'esp-radar-basics': {
    title: 'Escape from Tarkov ESP vs Radar Basics | Forum',
    description:
      'How wallhack ESP and 2D radar differ, BattlEye risks, and what new Escape from Tarkov buyers should read before installing overlays.',
  },
  'esp-setup': {
    title: 'First Escape from Tarkov ESP Setup | Wallhack',
    description:
      'Enable Escape from Tarkov ESP, test in the shooting range, tune colors and distance one step at a time. Starter layout before live PMC raid.',
  },
  'esp-vs-radar': {
    title: 'Escape from Tarkov ESP vs Radar | Player Picks',
    description:
      'On-screen ESP vs 2D radar for Escape from Tarkov PMC raid—what each shows, third-party risks, and what daily buyers prefer.',
  },
  'ext-loader': {
    title: 'External Escape from Tarkov Loader | Forum Explainer',
    description:
      'External Escape from Tarkov loader runs outside the game with overlay ESP and aimbot. Portal updates vs risky internal injectors.',
  },
  'f1-console': {
    title: 'Install Escape from Tarkov Loader After Paying',
    description:
      'Portal download, admin run once, the shooting range ESP test—quick post-checkout Escape from Tarkov loader path before online raid.',
  },
  'favorite-map': {
    title: 'Favorite Escape from Tarkov Map or Queue | Forum',
    description:
      'online raid vs PMC raid vs the shooting range—which Escape from Tarkov playlists you main and how that shapes ESP presets before checkout.',
  },
  'fov-settings': {
    title: 'Escape from Tarkov FOV Hack in online raid | Forum',
    description:
      'Widen Escape from Tarkov FOV without breaking aim feel. online raid players share comfortable FOV hack values paired with Lite ESP on PC.',
  },
  'fps-drop-long-session': {
    title: 'Escape from Tarkov FPS Drop Long Sessions',
    description:
      'Three-hour Escape from Tarkov sessions stutter? Restart loader and game, disable verbose logging, lower textures with overlays on.',
  },
  'fps-drops-patch': {
    title: 'Escape from Tarkov FPS Drops After Patch',
    description:
      'Stutter after Escape from Tarkov updates with overlays on? Driver, in-game settings, and ESP load tips from Windows 10 and 11 players.',
  },
  'hwid-check': {
    title: 'Escape from Tarkov HWID Ban Next Steps | Forum',
    description:
      'After BattlEye hardware flags: compare HWID spoofer vs new account. Escape from Tarkov buyers share checks before spoofing or appeals.',
  },
  'keybind-clash': {
    title: 'Escape from Tarkov Loader Keybind Clash',
    description:
      'Remap loader menu off crouch or ability binds so Escape from Tarkov movement keys stay untouched during live raid fights.',
  },
  'lite-or-pro': {
    title: 'Escape from Tarkov Lite or Pro for Aim? | Forum',
    description:
      'Need only ESP? Lite. Want aimbot and recoil? Pro. Compare Escape from Tarkov combat tiers on buytarkovcheats.net before you pay.',
  },
  'lite-pro': {
    title: 'Escape from Tarkov Lite vs Pro Modules | Forum',
    description:
      'Lite = ESP and radar. Pro adds aimbot and recoil macros. Compare Escape from Tarkov hack tiers before checkout on buytarkovcheats.net.',
  },
  'lite-upgrade-path': {
    title: 'Upgrade Escape from Tarkov Lite to Pro | Forum',
    description:
      'Mid-season Lite to Pro upgrade—configs usually carry over, but retune new aimbot tabs after the portal tier change.',
  },
  'mac-parallels-no': {
    title: 'Escape from Tarkov Hacks on Mac Parallels? | Forum',
    description:
      'Escape from Tarkov ESP needs native Windows 10/11. Parallels VMs fail BattlEye—buyers share why they built a small Win box instead.',
  },
  'mission-loot-filters': {
    title: 'Escape from Tarkov Utility ESP Filters | Forum',
    description:
      'Filter utility and loot ESP instead of disabling everything. Keep Escape from Tarkov player boxes; hide junk pings you ignore.',
  },
  'objective-radar-timing': {
    title: 'Escape from Tarkov Site Pushes With Radar',
    description:
      'Use radar distance before swinging a site. Raid timer plus dots for safer Escape from Tarkov PMC raid rotates and re-engagements.',
  },
  'overlay-too-busy': {
    title: 'Escape from Tarkov ESP Too Crowded | Forum',
    description:
      'Trim draw distance, team colors, and loot filters when Escape from Tarkov ESP clutters the screen in busy online raid site fights.',
  },
  'patch-day-status': {
    title: 'Escape from Tarkov Patch Day Status Flicker',
    description:
      'Status banner flickers green on patch day—wait for the stable build note before loading Escape from Tarkov ESP in online raid.',
  },
  'patch-wait-time': {
    title: 'How Long After Escape from Tarkov Patch? | Forum',
    description:
      'Yellow status after Escape from Tarkov or BattlEye patches? Back up configs, skip online raid, and wait for a stable green build note.',
  },
  'pre-install': {
    title: 'Before Installing Escape from Tarkov Hacks | Forum',
    description:
      'Read status banner, Windows build notes, and setup guides before installing Escape from Tarkov ESP or aimbot tools from the portal.',
  },
  'recoil-drill': {
    title: 'Test Escape from Tarkov Recoil Profiles | Forum',
    description:
      'Practice recoil and aimbot profiles per gun in the shooting range before raiding online. One weapon and one profile at a time.',
  },
  'second-monitor-map': {
    title: 'Escape from Tarkov Map on Second Monitor',
    description:
      'Wiki or map on iPad beside Escape from Tarkov—keep ESP on the main monitor only. Workflow tips that do not replace game sense.',
  },
  'security-init': {
    title: 'BattlEye Failed to Initialize | Forum',
    description:
      'BattlEye startup errors after Escape from Tarkov patches—verify game files, repair BattlEye, reboot. Not always an instant HWID ban.',
  },
  'share-presets': {
    title: 'Share Escape from Tarkov ESP Presets Safely',
    description:
      'Export portal JSON configs—never share passwords. Swap Escape from Tarkov Lite or Pro presets with friends on their own licenses.',
  },
  'shared-family-pc': {
    title: 'Family PC Escape from Tarkov Loader User',
    description:
      'Use a dedicated Windows user for Escape from Tarkov loader and portal login on shared PCs—isolate configs, downloads, and tickets.',
  },
  'skin-info': {
    title: 'Escape from Tarkov Skin Changer Limits | Forum',
    description:
      'Local weapon skin previews only—teammates see real inventory. Know Escape from Tarkov cosmetic limits before utility checkout.',
  },
  'smartscreen-loader': {
    title: 'SmartScreen Blocked Escape from Tarkov Loader',
    description:
      'Windows SmartScreen on first Escape from Tarkov loader download—verify portal hash, allow once, open a ticket if the build still fails.',
  },
  'spawn-overlay-timing': {
    title: 'When to Enable Escape from Tarkov Radar ESP',
    description:
      'Toggle full Escape from Tarkov ESP after spawn, not in buy phase, to cut loading noise before PMC or Scav raids rounds start.',
  },
  'strafe-safe': {
    title: 'Escape from Tarkov Strafe Drills With Pro Aim',
    description:
      'Safe the shooting range drills for aimbot smoothing—repeat counter-strafe patterns before copying profiles to live Escape from Tarkov servers.',
  },
  'strafe-server': {
    title: 'Escape from Tarkov Strafe on Custom Server',
    description:
      'Use the shooting range or a custom game to drill recoil and aimbot profiles before live Escape from Tarkov online raids queue.',
  },
  'stream-check': {
    title: 'Test Stream-Proof Escape from Tarkov ESP | OBS',
    description:
      'Record OBS or Game Bar tests so Escape from Tarkov ESP stays off your VOD. Stream-proof checklist for Lite and Pro before you go live.',
  },
  'thermal-map-colors': {
    title: 'Crowded Lobby Escape from Tarkov ESP Colors',
    description:
      'Thin Escape from Tarkov ESP outlines beat thick boxes when late-round fights crowd the screen—distance text near crosshair helps.',
  },
  'ugc-timeline': {
    title: 'Escape from Tarkov Ban Appeal Timelines | Forum',
    description:
      'Ban appeal paperwork takes weeks, not hours. Realistic expectations for Battlestate review and case tracking on Escape from Tarkov accounts.',
  },
  'vpn-portal-login': {
    title: 'VPN Blocking Escape from Tarkov Portal? | Forum',
    description:
      'Pause VPN for portal CDN downloads or split-tunnel Escape from Tarkov loader files—corporate VPN users share checkout workarounds.',
  },
  'wifi-vs-ethernet': {
    title: 'Escape from Tarkov Loader on Wi‑Fi Lag | Forum',
    description:
      'Portal downloads on Wi‑Fi are fine, but Escape from Tarkov online raid can stutter—Ethernet to the router fixed jitter for overlay users.',
  },
  'wrong-tier-refund': {
    title: 'Wrong Escape from Tarkov Tier Purchased | Forum',
    description:
      'Bought Pro but needed Lite? Open a support ticket with order ID—avoid chargebacks that lock your Escape from Tarkov buyer portal.',
  },
};

for (const [slug, meta] of Object.entries(FORUM)) {
  META[`/forum/${slug}/`] = meta;
}

/** Descriptions are hand-written to ≤150 chars — do not auto-pad (breaks sentences). */
for (const [route, entry] of Object.entries(META)) {
  const d = entry.description.trim();
  if (d.length > 150) {
    throw new Error(`Pre-patch description too long (${d.length}) on ${route}: ${d}`);
  }
  entry.description = d;
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function patchFile(relPath, routeFilter) {
  let text = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  let changed = 0;
  for (const [route, { title, description }] of Object.entries(META)) {
    if (routeFilter && !routeFilter(route)) continue;
    const titleLen = title.length;
    const descLen = description.length;
    if (titleLen > 60) throw new Error(`${route} title ${titleLen}: ${title}`);
    if (descLen > 150) throw new Error(`${route} desc ${descLen}: ${description}`);

    const routeEsc = escapeRe(route);
    const blockRe = new RegExp(
      `('${routeEsc}':\\s*\\{[\\s\\S]*?)(title:\\s*)'(?:\\\\'|[^'])*'([\\s\\S]*?description:\\s*)(?:\\n\\s*)?'(?:\\\\'|[^'])*'`,
      'm',
    );
    const m = text.match(blockRe);
    if (!m) {
      console.warn(`Skip (no block): ${route} in ${relPath}`);
      continue;
    }
    const next = text.replace(
      blockRe,
      `$1$2'${title.replace(/'/g, "\\'")}'$3'${description.replace(/'/g, "\\'")}'`,
    );
    if (next !== text) {
      text = next;
      changed++;
    }
  }
  fs.writeFileSync(path.join(ROOT, relPath), text);
  return changed;
}

const isCoreRoute = (r) =>
  r === '/blog/' || r === '/forum/' || (!r.startsWith('/blog/') && !r.startsWith('/forum/'));

const coreChanged = patchFile('src/config/pageSeo.ts', isCoreRoute);
const blogChanged = patchFile('src/config/pageSeoBlog.ts', (r) => r.startsWith('/blog/') && r !== '/blog/');
const forumChanged = patchFile('src/config/pageSeoForum.ts', (r) => r.startsWith('/forum/') && r !== '/forum/');

const titles = new Set();
const descs = new Set();
for (const { title, description } of Object.values(META)) {
  if (titles.has(title)) throw new Error(`Duplicate title: ${title}`);
  if (descs.has(description)) throw new Error(`Duplicate description: ${description}`);
  titles.add(title);
  descs.add(description);
}

console.log(`Patched core ${coreChanged}, blog ${blogChanged}, forum ${forumChanged} blocks.`);
console.log(`META entries: ${Object.keys(META).length}`);