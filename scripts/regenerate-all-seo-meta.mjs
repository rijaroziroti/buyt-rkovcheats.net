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
    title: 'Valorant Hacks 2026 | ESP, Aimbot & Radar PC',
    description:
      'Buy Valorant hacks on PC: ESP, wallhack, 2D radar, and Pro soft aim. Compare Lite vs Pro, read live Vanguard status, then loader setup.',
  },
  '/404/': {
    title: 'Page Not Found | hacksvalorant.net',
    description:
      'This hacksvalorant.net URL is gone or moved. Head home for Valorant hacks, live ESP status, loader guides, or support.',
  },
  '/about/': {
    title: 'About hacksvalorant.net | Valorant PC Store',
    description:
      'Who runs hacksvalorant.net, how we publish patch status for Valorant loaders, and where buyers get ESP and aimbot setup help on Windows.',
  },
  '/products/valorant-hacks/': {
    title: 'Buy Valorant Hacks | Compare Lite & Pro 2026',
    description:
      'Shop Valorant hacks: Lite ESP, Pro aimbot, HWID spoofer, and skin utilities on one hub. See modules, live status, and prices before checkout.',
  },
  '/products/valorant-hacks/lite/': {
    title: 'Valorant ESP & Wallhack | Lite Radar Hack',
    description:
      'Valorant Lite: player ESP, wallhack boxes, health bars, utility tags, and 2D radar for Unrated. Check live status before you buy.',
  },
  '/products/valorant-hacks/pro/': {
    title: 'Valorant Aimbot & ESP | Pro Soft Aim Hack',
    description:
      'Valorant Pro adds soft aim, triggerbot, and recoil help on top of full Lite ESP. Built for Competitive and Unrated—verify status first.',
  },
  '/products/valorant-hacks/hwid-spoofer/': {
    title: 'Valorant HWID Spoofer | Fix Vanguard HWID Ban',
    description:
      'Hardware flagged after a Vanguard ban? Valorant HWID spoofer with portal steps for Windows 10/11—not for account-only restrictions.',
  },
  '/products/valorant-hacks/ugc/': {
    title: 'Valorant Ban Appeal Tool | Case Templates',
    description:
      'Organize Valorant ban appeals with templates and case notes. Helps you file evidence; outcomes still depend on Riot and Vanguard review.',
  },
  '/products/valorant-hacks/unlock-all/': {
    title: 'Valorant Skin Changer | Local Gun Preview',
    description:
      'Preview Valorant skins and gun buddies on your client only. Teammates see real loadouts. Standalone cosmetic checkout from the hub.',
  },
  '/products/valorant-hacks/cloud-dma/': {
    title: 'Valorant DMA Cheats | Cloud Hardware Path',
    description:
      'Valorant Cloud DMA: remote hardware onboarding apart from Lite/Pro. Run the compatibility scan, then follow portal setup on Windows PC.',
  },
  '/products/valorant-hacks/utilities/': {
    title: 'Valorant Cheat Utilities | Spoofer & Skins',
    description:
      'Compare Valorant HWID spoofer, ban appeals, skin preview, and Cloud DMA utilities. Pick the tool that matches your PC or cosmetic goal.',
  },
  '/blog/': {
    title: 'Valorant Hack Guides | Loader & ESP Setup',
    description:
      'Valorant loader setup, Lite vs Pro picks, Vanguard patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
  },
  '/forum/': {
    title: 'Valorant Cheat Forum | ESP & Aimbot Talk',
    description:
      'Buyer threads on Valorant ESP, aim smoothing, tier picks, and loader errors after patches. Community tips—not official Riot support.',
  },
  '/reviews/': {
    title: 'Valorant Hacks Reviews | Buyer Ratings',
    description:
      'Real ratings for Valorant Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
  },
  '/faq/': {
    title: 'Valorant Cheats FAQ | Vanguard & Loader',
    description:
      'Answers on Valorant ban risk, Vanguard, Lite vs Pro, HWID tools, and post-checkout loader access. Read before you buy on hacksvalorant.net.',
  },
  '/terms/': {
    title: 'Valorant Hacks Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for Valorant cheat purchases on hacksvalorant.net. Read before you complete checkout.',
  },
  '/brand/': {
    title: 'hacksvalorant.net Brand Kit | Logos & Links',
    description:
      'Official Valorant Hacks logos, canonical URLs, anchor text rules, and pillar guides for reviewers, affiliates, and partners citing us.',
  },
  '/support/': {
    title: 'Valorant Loader Support | Fix Setup Errors',
    description:
      'Open a ticket with order ID, Windows build, and Vanguard errors. Loader delivery, HWID help, and checkout questions for Valorant buyers.',
  },
  '/status/': {
    title: 'Valorant Cheat Status | ESP Online Now?',
    description:
      'Live status for Valorant ESP, aimbot, and utilities after game or Vanguard patches. Wait for green before official matchmaking on PC.',
  },
  '/privacy/': {
    title: 'Privacy Policy | hacksvalorant.net',
    description:
      'How hacksvalorant.net handles cookies, analytics, support tickets, and checkout partner data—and what we never store on this domain.',
  },
  '/go/valorant/': {
    title: 'Checkout Valorant Hacks | Lite or Pro',
    description:
      'Secure checkout for Valorant Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows PC.',
  },
  '/go/skin-changer/': {
    title: 'Checkout Valorant Skin Changer',
    description:
      'Pay for Valorant skin preview utilities. Cosmetics render on your client only; portal access opens after payment clears.',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Valorant HWID Spoofer',
    description:
      'Buy Valorant HWID spoofer when Vanguard flagged your PC. Portal guide after checkout—use only for hardware-level restrictions.',
  },
  '/go/ugc/': {
    title: 'Checkout Valorant Ban Appeal Tool',
    description:
      'Appeal workspace for Valorant ban cases. Templates unlock after payment; outcomes still depend on Vanguard and Riot review.',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Valorant Cloud DMA',
    description:
      'Cloud DMA checkout separate from combat tiers. Start the onboarding scan in the buyer portal once your payment completes.',
  },
};

const BLOG = {
  'cheat-codes': {
    title: 'Valorant Cheat Codes vs Loader | Live Queues',
    description:
      'Custom lobby codes are not Unrated wallhacks. See what Valorant ESP loaders run in live matchmaking and when Lite makes sense on PC.',
  },
  'client-tips': {
    title: 'Valorant Range to Unrated | Practice Guide',
    description:
      'Move from The Range to live Valorant with ESP and aim help. What changes on real servers and which hack tier fits how you play.',
  },
  'use-codes': {
    title: 'Valorant Loader Setup | After Checkout',
    description:
      'Download the portal loader, import presets, test in The Range, then queue Unrated. Step-by-step Valorant hack setup after you pay.',
  },
  features: {
    title: 'Valorant Hack Features | Lite & Pro List',
    description:
      'Map ESP, radar, soft aim, and utilities to Valorant Lite, Pro, and standalone tools. Know what each checkout tier unlocks on PC.',
  },
  'console-cmds': {
    title: 'Valorant Debug vs Live Wallhack | PC Guide',
    description:
      'Practice Range tweaks are not Competitive wallhacks. Compare scope, Vanguard risk, and loader paths for Valorant on Windows.',
  },
  'lite-vs-pro': {
    title: 'Valorant Lite vs Pro | Which Hack to Buy',
    description:
      'Lite is ESP and radar only. Pro adds soft aim and triggerbot. Side-by-side Valorant modules and honest queue fit before checkout.',
  },
  script: {
    title: 'Valorant Soft Aim Settings | Pro Triggerbot',
    description:
      'Tune smoothing, FOV, and triggerbot on Valorant Pro. Cut through no-recoil hype and set aim that still looks natural in Unrated.',
  },
  esp: {
    title: 'Valorant Map Hack | ESP Boxes & Radar',
    description:
      'Valorant map hack means player ESP plus 2D radar: boxes, health, and distance caps. Lite-focused tuning for Unrated on Windows PC.',
  },
  fov: {
    title: 'Valorant FOV Hack | Wider View + ESP',
    description:
      'Widen FOV on Valorant Lite or Pro without breaking your aim feel. Pair with ESP in open fights—avoid extreme values that look off.',
  },
  skins: {
    title: 'Valorant Skin Changer Guide | Local Preview',
    description:
      'Local weapon skin and buddy preview on your client. Teammates keep real inventories. Cosmetic utility checkout apart from combat tiers.',
  },
  'security-patch': {
    title: 'Valorant Patch Day | Vanguard Loader Status',
    description:
      'After Valorant or Vanguard updates: check status, grab a fresh loader, and skip undetected ads until the build note is stable and green.',
  },
  hwid: {
    title: 'Valorant HWID Spoofer | After Vanguard Ban',
    description:
      'New account dies on one PC only? Hardware may be flagged. Spoof steps, restore points, and when ban appeals beat another purchase.',
  },
  'buy-guide': {
    title: 'How to Buy Valorant Hacks | 2026 Checkout',
    description:
      'Pick Lite or Pro, pay on partner checkout, open the buyer portal for loader and configs. Status checks and pricing tips included.',
  },
  bones: {
    title: 'Valorant Aimbot Bones | Head vs Body',
    description:
      'Head vs body priority and gun profiles on Valorant Pro. Example settings for Unrated without looking robotic on killcam.',
  },
  'security-error': {
    title: 'Vanguard Failed to Initialize | Valorant Fix',
    description:
      'Vanguard startup errors are often broken installs—not instant bans. Repair steps before you buy HWID tools or appeal help.',
  },
  external: {
    title: 'External vs Internal Valorant Cheats',
    description:
      'Why hacksvalorant.net uses an external loader, how overlays attach, and how portal updates differ from injected Valorant DLL cheats.',
  },
  'stream-proof': {
    title: 'Stream-Proof Valorant ESP | OBS Checklist',
    description:
      'Hide Valorant ESP from OBS and Discord capture before you stream. Quick record-and-review workflow for Lite and Pro on Windows.',
  },
  'valorant-esp-explained': {
    title: 'Valorant Player ESP | Wallhack Explained',
    description:
      'Boxes, distance, health, and skeleton ESP in 5v5 Valorant. Which Lite and Pro presets to load before your first live queue.',
  },
  'valorant-ability-esp': {
    title: 'Valorant Utility ESP | Spike & Abilities',
    description:
      'Ability, spike, and weapon awareness filters for Competitive and Unrated. Keep Valorant utility ESP readable without HUD clutter.',
  },
  'valorant-modes-guide': {
    title: 'Valorant Modes Guide | Unrated & Ranked',
    description:
      'How Unrated, Competitive, Swiftplay, and The Range map to Valorant hack modules. Search terms vs labels on hacksvalorant.net.',
  },
  'ban-risk-official': {
    title: 'Valorant Ban Risk | Vanguard & Reports',
    description:
      'Vanguard, player reports, and patch-day risk in official Valorant matchmaking. What buyers should expect—no undetected promises.',
  },
  'compare-valorant-hacks': {
    title: 'Best Valorant Hacks 2026 | Compare Prices',
    description:
      'Best Valorant hacks 2026: Lite vs Pro modules, real hub prices, status workflow, and support paths before you checkout on PC.',
  },
  'script-limits': {
    title: 'Valorant Aimbot Limits | FOV & Smoothing',
    description:
      'FOV circles, smoothing caps, and hotkeys on Valorant Pro. Why rage aim burns accounts—and how to test safely in The Range.',
  },
  'valorant-hacks-features': {
    title: 'Valorant Cheats List 2026 | All Modules',
    description:
      'Full Valorant cheats list: Lite vs Pro ESP, aimbot stacks, pricing, status workflow, and links to ban risk and loader setup.',
  },
};

for (const [slug, meta] of Object.entries(BLOG)) {
  META[`/blog/${slug}/`] = meta;
}

const FORUM = {
  'admin-official': {
    title: 'Valorant Hacks on Live Servers? | Forum',
    description:
      'Live Valorant matchmaking needs the external loader—not dev codes. Test ESP in The Range when hacksvalorant.net status is green.',
  },
  'after-patch': {
    title: 'After a Valorant Patch | ESP Checklist',
    description:
      'Post-patch Valorant routine: status banner, new loader, The Range ESP check, then Unrated. Skip yellow builds on Vanguard patch days.',
  },
  'aim-smooth': {
    title: 'Valorant Aimbot Smoothing | How It Feels',
    description:
      'How smoothing and FOV circles change Pro aim assist in Valorant. Conservative tuning tips for natural-looking Unrated fights.',
  },
  'aim-smoothing-start': {
    title: 'Starter Valorant Aim Smoothing | Forum',
    description:
      'High smoothing, tight FOV, one gun in The Range—natural Pro defaults before you queue Valorant Unrated or Competitive.',
  },
  'valorant-account-security': {
    title: 'Valorant Account Security Tips | Forum',
    description:
      'Avoid shady downloads and leaked portal logins. Account safety habits for Valorant players using external loaders on Windows.',
  },
  'valorant-minimal-overlay': {
    title: 'Minimal Valorant ESP in Swiftplay | Forum',
    description:
      'Player ESP only, radar off for short queues—lighter Valorant overlay when you trust audio in fast Unrated or Swiftplay sessions.',
  },
  'valorant-radar-tip': {
    title: 'Valorant Radar Hack Settings | Unrated',
    description:
      'Smaller radar dots and lower refresh for Valorant Unrated. Pair 2D radar with audio instead of maxed ESP noise.',
  },
  'valorant-tool-features-discussion': {
    title: 'Compare Valorant Hack Shops | Forum',
    description:
      'Compatibility, updates, support, or module lists—what Valorant buyers check when comparing ESP and aimbot storefronts.',
  },
  'valorant-patch-tool-compatibility': {
    title: 'Valorant Patch Broke Hacks? | Forum',
    description:
      'Do Valorant updates break ESP and aimbot builds? Wait for portal builds and green status before you queue official matchmaking.',
  },
  'audio-vs-esp': {
    title: 'Valorant ESP vs Sound | Forum Debate',
    description:
      'Do not mute footsteps for radar-only habits. Valorant players say audio plus ESP beats wallhack-only awareness in duels.',
  },
  'backup-before-update': {
    title: 'Back Up Valorant Presets | Windows Patch',
    description:
      'Export Valorant portal configs before Windows or game patches wipe custom ESP and aimbot profiles on your gaming PC.',
  },
  'beginner-mistakes': {
    title: 'Valorant Beginner Mistakes | Forum',
    description:
      'New Valorant players overload overlays and queue types. Community advice before you add ESP or aim help to Unrated grind.',
  },
  'best-valorant-maps-for-beginners': {
    title: 'Best Valorant Maps for New Players',
    description:
      'Ascent, Bind, or Haven first? New Valorant players discuss map learning paths before buying ESP tools on hacksvalorant.net.',
  },
  'budget-weapons': {
    title: 'Budget Valorant Loadouts | Unrated Tips',
    description:
      'Cheap buy routes that still win Unrated fights. Economy talk for players pairing Lite ESP with smart Valorant weapon choices.',
  },
  'camo-local-only': {
    title: 'Valorant Skin Preview Visible? | Forum',
    description:
      'Skin previews are local only in Valorant—teammates see default guns. Know cosmetic limits before you clip or stream.',
  },
  'cave-night-colors': {
    title: 'Valorant ESP Colors on Dark Maps',
    description:
      'Soft cyan boxes and amber utility pings for low-light Valorant maps—readable ESP without bloom on night site fights.',
  },
  'cave-preset': {
    title: 'Competitive vs Unrated ESP Presets',
    description:
      'Separate Valorant ESP presets for Competitive and Unrated—tighter boxes in ranked, wider radar for chaotic Unrated lobbies.',
  },
  'chargeback-warning': {
    title: 'Valorant Portal Locked After Chargeback',
    description:
      'Disputing Valorant hack payment can lock the portal. Email support with proof before your bank chargeback goes through.',
  },
  'choose-tier': {
    title: 'Pick Valorant Lite or Pro | Forum',
    description:
      'Match Valorant hack modules to your queues—ESP-only Lite or aimbot Pro. Compare features on the hub, then use secure checkout.',
  },
  'cloud-dma-question': {
    title: 'Valorant Cloud DMA vs Lite | Forum',
    description:
      'Cloud DMA is hardware onboarding—not a replacement for Lite ESP or Pro aimbot. Read both Valorant product pages before you buy.',
  },
  'discord-ticket-speed': {
    title: 'Faster Valorant Support Tickets | Forum',
    description:
      'Include order email, Windows build, and exact loader errors for faster Valorant hack support replies on hacksvalorant.net.',
  },
  'dual-monitor-overlay': {
    title: 'Valorant ESP Offset Dual Monitors',
    description:
      'Fix misaligned Valorant ESP when Windows scaling or wrong GPU output shifts overlays on dual-monitor Windows setups.',
  },
  'duo-comms-overlay': {
    title: 'Valorant Callouts vs Radar Colors',
    description:
      'Sync duo callouts with radar color keys so north/south comms match your Valorant ESP minimap overlay in Unrated stacks.',
  },
  'esp-include': {
    title: 'Valorant Lite ESP Modules | Forum',
    description:
      'Boxes, spike timers, radar, and distance labels on Valorant Lite—what buyers get before ESP checkout and first Unrated queue.',
  },
  'esp-radar-basics': {
    title: 'Valorant ESP vs Radar Basics | Forum',
    description:
      'How wallhack ESP and 2D radar differ, Vanguard risks, and what new Valorant buyers should read before installing overlays.',
  },
  'esp-setup': {
    title: 'First Valorant ESP Setup | Wallhack',
    description:
      'Enable Valorant ESP, test in The Range, tune colors and distance one step at a time. Starter layout before live Competitive.',
  },
  'esp-vs-radar': {
    title: 'Valorant ESP vs Radar | Player Picks',
    description:
      'On-screen ESP vs 2D radar for Valorant Competitive—what each shows, third-party risks, and what daily buyers prefer.',
  },
  'ext-loader': {
    title: 'External Valorant Loader | Forum Explainer',
    description:
      'External Valorant loader runs outside the game with overlay ESP and aimbot. Portal updates vs risky internal injectors.',
  },
  'f1-console': {
    title: 'Install Valorant Loader After Paying',
    description:
      'Portal download, admin run once, The Range ESP test—quick post-checkout Valorant loader path before Unrated queue.',
  },
  'favorite-map': {
    title: 'Favorite Valorant Map or Queue | Forum',
    description:
      'Unrated vs Competitive vs The Range—which Valorant playlists you main and how that shapes ESP presets before checkout.',
  },
  'fov-settings': {
    title: 'Valorant FOV Hack in Unrated | Forum',
    description:
      'Widen Valorant FOV without breaking aim feel. Unrated players share comfortable FOV hack values paired with Lite ESP on PC.',
  },
  'fps-drop-long-session': {
    title: 'Valorant FPS Drop Long Sessions',
    description:
      'Three-hour Valorant sessions stutter? Restart loader and game, disable verbose logging, lower textures with overlays on.',
  },
  'fps-drops-patch': {
    title: 'Valorant FPS Drops After Patch',
    description:
      'Stutter after Valorant updates with overlays on? Driver, in-game settings, and ESP load tips from Windows 10 and 11 players.',
  },
  'hwid-check': {
    title: 'Valorant HWID Ban Next Steps | Forum',
    description:
      'After Vanguard hardware flags: compare HWID spoofer vs new account. Valorant buyers share checks before spoofing or appeals.',
  },
  'keybind-clash': {
    title: 'Valorant Loader Keybind Clash',
    description:
      'Remap loader menu off crouch or ability binds so Valorant movement keys stay untouched during live Unrated fights.',
  },
  'lite-or-pro': {
    title: 'Valorant Lite or Pro for Aim? | Forum',
    description:
      'Need only ESP? Lite. Want aimbot and recoil? Pro. Compare Valorant combat tiers on hacksvalorant.net before you pay.',
  },
  'lite-pro': {
    title: 'Valorant Lite vs Pro Modules | Forum',
    description:
      'Lite = ESP and radar. Pro adds aimbot and recoil macros. Compare Valorant hack tiers before checkout on hacksvalorant.net.',
  },
  'lite-upgrade-path': {
    title: 'Upgrade Valorant Lite to Pro | Forum',
    description:
      'Mid-season Lite to Pro upgrade—configs usually carry over, but retune new aimbot tabs after the portal tier change.',
  },
  'mac-parallels-no': {
    title: 'Valorant Hacks on Mac Parallels? | Forum',
    description:
      'Valorant ESP needs native Windows 10/11. Parallels VMs fail Vanguard—buyers share why they built a small Win box instead.',
  },
  'mission-loot-filters': {
    title: 'Valorant Utility ESP Filters | Forum',
    description:
      'Filter utility and ability ESP instead of disabling everything. Keep Valorant player boxes; hide junk pings you ignore.',
  },
  'objective-radar-timing': {
    title: 'Valorant Site Pushes With Radar',
    description:
      'Use radar distance before swinging a site. Spike timer plus dots for safer Valorant Competitive rotates and retakes.',
  },
  'overlay-too-busy': {
    title: 'Valorant ESP Too Crowded | Forum',
    description:
      'Trim draw distance, team colors, and utility filters when Valorant ESP clutters the screen in busy ranked site fights.',
  },
  'patch-day-status': {
    title: 'Valorant Patch Day Status Flicker',
    description:
      'Status banner flickers green on patch day—wait for the stable build note before loading Valorant ESP in Unrated.',
  },
  'patch-wait-time': {
    title: 'How Long After Valorant Patch? | Forum',
    description:
      'Yellow status after Valorant or Vanguard patches? Back up configs, skip ranked, and wait for a stable green build note.',
  },
  'pre-install': {
    title: 'Before Installing Valorant Hacks | Forum',
    description:
      'Read status banner, Windows build notes, and setup guides before installing Valorant ESP or aimbot tools from the portal.',
  },
  'recoil-drill': {
    title: 'Test Valorant Recoil Profiles | Forum',
    description:
      'Practice recoil and aimbot profiles per gun in The Range before Unrated. One weapon and one profile at a time.',
  },
  'second-monitor-map': {
    title: 'Valorant Map on Second Monitor',
    description:
      'Wiki or map on iPad beside Valorant—keep ESP on the main monitor only. Workflow tips that do not replace game sense.',
  },
  'security-init': {
    title: 'Vanguard Failed to Initialize | Forum',
    description:
      'Vanguard startup errors after Valorant patches—verify game files, repair Vanguard, reboot. Not always an instant HWID ban.',
  },
  'share-presets': {
    title: 'Share Valorant ESP Presets Safely',
    description:
      'Export portal JSON configs—never share passwords. Swap Valorant Lite or Pro presets with friends on their own licenses.',
  },
  'shared-family-pc': {
    title: 'Family PC Valorant Loader User',
    description:
      'Use a dedicated Windows user for Valorant loader and portal login on shared PCs—isolate configs, downloads, and tickets.',
  },
  'skin-info': {
    title: 'Valorant Skin Changer Limits | Forum',
    description:
      'Local weapon skin previews only—teammates see real inventory. Know Valorant cosmetic limits before utility checkout.',
  },
  'smartscreen-loader': {
    title: 'SmartScreen Blocked Valorant Loader',
    description:
      'Windows SmartScreen on first Valorant loader download—verify portal hash, allow once, open a ticket if the build still fails.',
  },
  'spawn-overlay-timing': {
    title: 'When to Enable Valorant Radar ESP',
    description:
      'Toggle full Valorant ESP after spawn, not in buy phase, to cut loading noise before Competitive or Unrated rounds start.',
  },
  'strafe-safe': {
    title: 'Valorant Strafe Drills With Pro Aim',
    description:
      'Safe The Range drills for aimbot smoothing—repeat counter-strafe patterns before copying profiles to live Valorant servers.',
  },
  'strafe-server': {
    title: 'Valorant Strafe on Custom Server',
    description:
      'Use The Range or a custom game to drill recoil and aimbot profiles before live Valorant Unrated or Competitive queue.',
  },
  'stream-check': {
    title: 'Test Stream-Proof Valorant ESP | OBS',
    description:
      'Record OBS or Game Bar tests so Valorant ESP stays off your VOD. Stream-proof checklist for Lite and Pro before you go live.',
  },
  'thermal-map-colors': {
    title: 'Crowded Lobby Valorant ESP Colors',
    description:
      'Thin Valorant ESP outlines beat thick boxes when late-round fights crowd the screen—distance text near crosshair helps.',
  },
  'ugc-timeline': {
    title: 'Valorant Ban Appeal Timelines | Forum',
    description:
      'Ban appeal paperwork takes weeks, not hours. Realistic expectations for Riot review and case tracking on Valorant accounts.',
  },
  'vpn-portal-login': {
    title: 'VPN Blocking Valorant Portal? | Forum',
    description:
      'Pause VPN for portal CDN downloads or split-tunnel Valorant loader files—corporate VPN users share checkout workarounds.',
  },
  'wifi-vs-ethernet': {
    title: 'Valorant Loader on Wi‑Fi Lag | Forum',
    description:
      'Portal downloads on Wi‑Fi are fine, but Valorant Unrated can stutter—Ethernet to the router fixed jitter for overlay users.',
  },
  'wrong-tier-refund': {
    title: 'Wrong Valorant Tier Purchased | Forum',
    description:
      'Bought Pro but needed Lite? Open a support ticket with order ID—avoid chargebacks that lock your Valorant buyer portal.',
  },
};

for (const [slug, meta] of Object.entries(FORUM)) {
  META[`/forum/${slug}/`] = meta;
}

/** Route-hash picks a unique tail so short copy can land near 145–150 chars without dupes. */
function routeHash(route) {
  let h = 2166136261;
  for (let i = 0; i < route.length; i++) {
    h ^= route.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const DESCRIPTION_TAILS = [
  ' Read the free hacksvalorant.net guide.',
  ' Updated for Windows 10 and 11 PC buyers.',
  ' Check live status before you queue Unrated.',
  ' Lite and Pro tiers compared on the hub.',
  ' Vanguard patch tips from real buyers.',
  ' Portal loader steps after secure checkout.',
  ' Compare ESP modules before you pay today.',
  ' Honest ban-risk notes for official queues.',
  ' The Range tests first, then live matchmaking.',
  ' Support tickets welcome if setup fails.',
  ' Hub pricing, status, and setup in one place.',
  ' Built for Unrated and Competitive on PC.',
  ' External loader workflow explained clearly.',
  ' No undetected hype—check green status first.',
  ' Bookmark for the next Valorant patch day.',
  ' Join buyer threads on hacksvalorant.net.',
  ' Step-by-step help after partner checkout.',
  ' Skin utilities stay separate from combat tiers.',
  ' HWID and appeal tools linked from the hub.',
  ' Radar, ESP, and aim modules in plain English.',
  ' New here? Start at the Valorant hacks hub.',
  ' Free forum tips—community, not Riot support.',
  ' Tune presets before your first ranked game.',
  ' OBS stream-proof checks linked from our blog.',
  ' Compare Lite ESP vs Pro aim on one page.',
  ' Cloud DMA path documented apart from combat.',
  ' Refund rules and license terms on /terms/.',
  ' Star ratings from verified Valorant buyers.',
  ' FAQ covers Vanguard, loader, and HWID bans.',
  ' Fast answers for post-checkout loader errors.',
  ' Competitive rotations: radar plus sound still win.',
  ' Swiftplay and Unrated preset ideas inside.',
  ' Triggerbot and smoothing guides on the blog.',
  ' Utility ESP filters without HUD clutter.',
  ' Spike timer overlays explained for retakes.',
  ' Appeal templates stay in the UGC utility tier.',
  ' Spoofer guide for hardware-level Vanguard flags.',
  ' Local skin preview—cosmetics never sync live.',
  ' Ethernet beats Wi‑Fi jitter for long sessions.',
  ' Chargeback warnings: keep portal access open.',
];

const MICRO_TAILS = [
  ' See hacksvalorant.net.',
  ' Windows PC tips inside.',
  ' Check hub status first.',
  ' Lite vs Pro on the hub.',
  ' Vanguard-aware buyer notes.',
  ' Free forum thread—join in.',
  ' Read before you checkout.',
  ' External loader workflow.',
  ' Unrated setup after pay.',
  ' Status green, then queue.',
  ' Portal help if setup fails.',
  ' No undetected promises here.',
  ' The Range test, then queue.',
  ' ESP and radar in plain talk.',
  ' Honest ban-risk context.',
  ' Star reviews on the hub.',
  ' Patch-day checklist linked.',
  ' Support ticket tips included.',
  ' Competitive and Unrated notes.',
  ' Cosmetically separate tiers.',
];

function polishDescription(route, description) {
  const desc = description.trim();
  if (desc.length >= 145) return desc;
  const tails = [...DESCRIPTION_TAILS, ...MICRO_TAILS];
  const start = routeHash(route) % tails.length;
  let best = desc;
  for (let i = 0; i < tails.length; i++) {
    const tail = tails[(start + i) % tails.length];
    let base = desc.endsWith('.') ? desc.slice(0, -1) : desc;
    while (base.length + tail.length + 2 > 150 && base.split(/\s+/).length > 8) {
      const shorter = base.replace(/\s+[^.\s]+\.?$/, '').trim();
      if (shorter === base) break;
      base = shorter;
    }
    const candidate = `${base}. ${tail}`.replace(/\s+/g, ' ').trim();
    if (candidate.length > 150) continue;
    if (candidate.length > best.length) best = candidate;
    if (candidate.length >= 142) return candidate;
  }
  return best.length > desc.length ? best : desc;
}

for (const [route, entry] of Object.entries(META)) {
  entry.description = polishDescription(route, entry.description);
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