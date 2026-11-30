import type { IconName } from '../components/icons/types';
import { blogPostPath, normalizeInternalPath, productPath, ROUTES } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'scripts'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const lite = link('Valorant Lite (ESP & radar)', productPath('lite'));
const pro = link('Valorant Pro (script & recoil control modules)', productPath('pro'));
const productsHub = link('Valorant hack products', ROUTES.products);
const hwid = link('HWID Spoofer', productPath('hwid-spoofer'));
const ugc = link('account recovery', productPath('ugc'));
const skin = link('Skin preview', productPath('unlock-all'));
const faqPage = link('full FAQ', ROUTES.faq);
const blog = link('blog guides', ROUTES.blog);

const guideFeatures = link('Valorant hacks features guide', blogPostPath('features'));
const guideLiteVsPro = link('feature comparison guide', blogPostPath('lite-vs-pro'));
const guideEsp = link('ESP and radar setup guide', blogPostPath('esp'));
const guidePatch = link('game patch day checklist', blogPostPath('security-patch'));
const guideBanRisk = link('ban risk guide', blogPostPath('ban-risk-official'));
const guideBuy = link('how to buy Valorant hacks in 2026', blogPostPath('buy-guide'));
const guideExternal = link('external cheat guide', blogPostPath('external'));
const guideStream = link('stream-proof setup guide', blogPostPath('stream-proof'));
const guideAdmin = link('in-game console and debug commands guide', blogPostPath('cheat-codes'));
const guideHwid = link('HWID spoofer vs new account guide', blogPostPath('hwid'));
const guideBeInit = link('anti-cheat failed to initialize troubleshooting guide', blogPostPath('security-error'));
const guideCombo = link('script and recoil control scripts guide', blogPostPath('script'));

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'status',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Where do I check if Valorant hacks are online?',
    a: a('Look at the status banner on hacksvalorant.net (and the status channel if you use Discord). Check it after every Valorant or Vanguard patch before you launch the loader.'),
  },
  {
    id: 'after-buy',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'What happens after I buy?',
    a: a('Your portal unlocks the loader, setup guide and config library via our secure checkout. Follow the guide before launching Valorant, and start the loader before the game so Riot Vanguard sees a clean launch order.'),
  },
  {
    id: 'ban-risk',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can I get banned using Valorant hacks?',
    a: a('Yes. Vanguard, server checks, and player reports all play a part, and bans can stick to your account or hardware. Read status, use calm settings, and only proceed if you accept that risk.'),
  },
  {
    id: 'platforms',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Which platforms are supported?',
    a: a('Valorant on Windows 10 or 11 (64-bit) only. Consoles, macOS, and Linux are not supported.'),
  },
  {
    id: 'license-move',
    topic: 'setup',
    icon: 'faqLicenseMove',
    q: 'Can I move my license to a new PC?',
    a: a('Yes—use the HWID reset in your portal or open a Support ticket. Limits depend on your access plan.'),
  },
  {
    id: 'products-page',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where are products and utilities listed?',
    a: `${productsHub} lists combat packages, ${hwid}, ${ugc}, and ${skin} with feature lists and checkout via our partner.`,
  },
  {
    id: 'what-is-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What is Valorant ESP and what does it show?',
    a: `Player ESP draws boxes, names, health, distance and skeletons through walls and utility. Spawn timer ESP highlights nearby enemies, supply crates, utility tiers, and damage indicators. ${lite} covers the full awareness overlay. ${pro} adds aim assist on top. Setup details are in the ${guideEsp}.`,
    scopes: ['lite', 'pro'],
  },
  {
    id: 'esp-vs-scripts',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'What is the difference between ESP and script?',
    a: `ESP and radar only show info. They do not move your crosshair. Aim assist and recoil tools live on ${pro}. If you only want overlays, ${lite} is the quieter pick.`,
  },
  {
    id: 'aimbot-esp-wallhack',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'What is the difference between aimbot, ESP, and wallhack on Valorant?',
    a: `ESP is the extra boxes, health, distance, spike and utility timers, and radar stuff on your screen. When people say wallhack, they usually mean that same player ESP through walls. Aimbot and Trigger Bot on ${pro} actually move or click for you based on your sliders. ${lite} is awareness only. More detail in the ${guideLiteVsPro} and ${guideEsp}.`,
  },
  {
    id: 'radar-hack-lite',
    topic: 'esp',
    icon: 'faqEspSafer',
    q: 'Is the 2D radar the same as a radar hack?',
    a: `On ${lite}, the 2D radar is a top-down overlay of nearby players—many buyers search "radar hack" and mean this, not the in-game minimap alone. It ships with player ESP and spike and utility timer callouts. Tune render distance so Unrated match lobbies stay readable.`,
    scopes: ['lite', 'pro'],
  },
  {
    id: 'triggerbot-pro',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'What does Trigger Bot do on Valorant Pro?',
    a: `Trigger Bot fires when your crosshair is on a valid target, with a delay you set. It is a ${pro} module only—not on ${lite}. Most buyers leave it off until aimbot smoothing feels natural, then add a reaction delay so clicks do not look instant. Details in the ${guideCombo}.`,
    scopes: ['pro'],
  },
  {
    id: 'patch-wait-cheats',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'How long should I wait after an Valorant patch before using cheats?',
    a: `Wait until the status banner shows green for your tier. Patches can break loaders for hours or days. Grab the new build in the portal, test in The Range, then try a quiet Unrated match. Steps: ${guidePatch}.`,
  },
  {
    id: 'recoil-not-zero',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'Is recoil control the same as "no recoil" cheats?',
    a: `No. ${pro} uses Recoil control macros / Timing precision to pull spray patterns down—you still aim. Sellers who promise zero recoil often mean 100% compensation, which looks robotic on Vandal and Phantom traces. Start below max and test per role in The Range.`,
    scopes: ['pro'],
  },
  {
    id: 'undetected-claims',
    topic: 'safety',
    icon: 'faqUndetected',
    q: 'Are Valorant cheats undetected?',
    a: `Nobody can promise permanent undetected access. Riot Vanguard, player reports, and patch-day updates always apply. We publish live status instead of undetected badges. Read the ${guidePatch} and ${guideBanRisk} before you queue public.`,
  },
  {
    id: 'hack-price-hub',
    topic: 'products',
    icon: 'faqAfterBuy',
    q: 'Where do I see Valorant hack prices?',
    a: `Lite and Pro pricing is on the ${productsHub} before checkout. Plans can change when modules update—always confirm price on the product card the day you buy. Utilities (HWID, account recovery, skins, DMA) have separate prices on their pages.`,
  },
  {
    id: 'which-tier-esp',
    topic: 'plans',
    icon: 'faqWhichTierEsp',
    q: 'Which feature set do I need for ESP only?',
    a: `${lite} is awareness only: Player ESP, ability timer ESP, radar, FOV hack and stream-proof overlay. ${pro} adds Script, movement assist and Recoil control macros.`,
    scopes: ['lite'],
  },
  {
    id: 'which-tier-scripts',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'Which feature set includes Script and Recoil control macros?',
    a: `${pro} ships Script, movement assist, Target priority, Trigger Bot and Recoil control macros / Timing precision. ${lite} has no aim assist—it is overlay only.`,
    scopes: ['pro'],
  },
  {
    id: 'aim-modes',
    topic: 'scripts',
    icon: 'faqEspVsScripts',
    q: 'Script or movement assist—which should I use?',
    a: `Script locks on hard inside its FOV circle and is the most obvious in a killcam or spectate. movement assist only pulls the crosshair toward the target with smoothing, which looks closer to a human. Start with movement assist, a small FOV and a humanized smoothing value. See the ${guideCombo}.`,
    scopes: ['pro'],
  },
  {
    id: 'no-recoil control',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'How does Recoil control macros work in Valorant?',
    a: `Recoil macros pull sprays down per gun profile. Keep compensation under 100% so your counter-strafes still look normal. Test each main in The Range before you queue Unrated.`,
    scopes: ['pro'],
  },
  {
    id: 'rank-lite-vs-pro',
    topic: 'plans',
    icon: 'faqRankTiers',
    q: 'How do you rank Lite vs Pro?',
    a: `ESP and radar only → ${lite}. Team fights with aim assist → ${pro}. Cosmetics and utilities → ${skin}. Compare on each cheat page, in the ${guideLiteVsPro}, or in the ${faqPage}.`,
  },
  {
    id: 'stream-proof',
    topic: 'esp',
    icon: 'faqStreamProof',
    q: 'Can OBS capture my overlay?',
    a: `Stream-proof mode on ${lite} and ${pro} hides overlays from OBS, Support share and capture cards. Record a short local test before going live. Full steps are in the ${guideStream}.`,
  },
  {
    id: 'patch-ready',
    topic: 'safety',
    icon: 'faqUndetected',
    q: 'Are patch-ready Valorant hacks guaranteed?',
    a: a('No. Patch-ready is the current status on the product page—not a permanent guarantee. Stop if the build shows updating, testing or detected, and never play on your main account while a status is unclear.'),
  },
  {
    id: 'esp-safer',
    topic: 'safety',
    icon: 'faqEspSafer',
    q: 'Is ESP-only safer than script?',
    a: a('ESP is quieter than an obvious script or no-recoil control pattern in a killcam, but it is still a cheat. Admins, clips and Riot Vanguard do not ignore overlays because aim assist is off. Wallbang-free play and sensible reaction timing reduce reports.'),
  },
  {
    id: 'hwid-when',
    topic: 'products',
    icon: 'faqHwidWhen',
    q: 'When do I need the HWID Spoofer?',
    a: `Use ${hwid} when a fresh Valorant account gets blocked instantly on one PC but works on another—a hardware-level restriction. It is not for account-only bans; see ${ugc} for appeal workflows instead.`,
    scopes: ['hwid-spoofer'],
  },
  {
    id: 'hwid-after-ban',
    topic: 'safety',
    icon: 'faqHwidWhen',
    q: 'Do I need a new account and a spoofer after a Vanguard ban?',
    a: `Usually both: a new Valorant account with Valorant, plus ${hwid} if the ban is tied to your hardware. Read the ${guideHwid} before buying anything, and never reuse the banned account on your main PC.`,
  },
  {
    id: 'ugc-what',
    topic: 'products',
    icon: 'faqUgcWhat',
    q: 'What is account recovery?',
    a: `${ugc} (Unban & Governance Control) is an appeal workspace for Valorant / Vanguard and Vanguard bans and Valorant account restrictions—custom workflows and case tracking, not a guaranteed unban service.`,
    scopes: ['ugc'],
  },
  {
    id: 'skin-changer',
    topic: 'products',
    icon: 'faqSkinChanger',
    q: 'Does Skin preview modify my local client inventory?',
    a: `${skin} previews cosmetic skins, emotes and skin chromas locally on your client. Other players see your real inventory. Available as a standalone utility for cosmetic preview only.`,
    scopes: ['unlock-all'],
  },
  {
    id: 'external-loader',
    topic: 'products',
    icon: 'faqExternalLoader',
    q: 'Is the loader injected into the Valorant folder?',
    a: `Valorant Hacks runs external with cloud config sync—no files are written into the Valorant install directory. ban risk still applies. See the ${guideExternal} and ${productsHub}.`,
  },
  {
    id: 'blog-vs-cheats',
    topic: 'blog',
    icon: 'faqBlogVsCheats',
    q: 'Is The Range or Deathmatch the same as Valorant hacks?',
    a: `No. in-game client limitations like dev-only debug toggles only work for admins on servers you own or moderate. Paid Valorant hacks are separate products for live sessions—see ${lite} and ${pro}, and the ${guideAdmin}.`,
  },
  {
    id: 'blog-setup',
    topic: 'blog',
    icon: 'faqBlogSetup',
    q: 'Where do blog setup guides point for purchase?',
    a: `Guides link to product pages and ${productsHub}. Checkout runs through our secure partner—never paste loader files from random unsolicited DMs. Walkthrough: ${guideBuy}.`,
  },
  {
    id: 'compare-plans',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'Where do I compare plans side by side?',
    a: `Each combat product page includes a compare table. The ${faqPage} collects product, cheat and blog answers in one place, and the ${guideFeatures} maps every module to an access plan.`,
  },
  {
    id: 'who-lite',
    topic: 'plans',
    icon: 'faqWhoLite',
    q: 'Who should stay on Lite?',
    a: `Players who only want awareness—Player ESP, Spawn timer ESP and radar—and will not touch aim assist. If you keep wanting speed control, buy ${pro} instead.`,
    scopes: ['lite'],
  },
  {
    id: 'who-pro',
    topic: 'plans',
    icon: 'faqWhoPro',
    q: 'Who should buy Pro?',
    a: `Unrated match players who want script, movement assist, and recoil control macros with ESP and radar already included. Pro is the most popular tier at hacksvalorant.net.`,
    scopes: ['pro'],
  },
  {
    id: 'be-update',
    topic: 'safety',
    icon: 'faqBeUpdate',
    q: 'What should I do after a Vanguard or Valorant update?',
    a: a('Check hacksvalorant.net status and status channel. Do not launch until the banner shows online. Reload your loader, then use conservative presets and test on a private server or The Range first. The game patch day checklist covers the full routine.'),
  },
  {
    id: 'security-init',
    topic: 'setup',
    icon: 'faqBeUpdate',
    q: 'Riot Vanguard says it failed to initialize—is that a ban?',
    a: `Usually not. It is most often a broken Vanguard install, a service conflict or a blocked driver. Run the Valorant repair tool, reinstall the Vanguard module from the loader folder and restart before assuming a ban. See the ${guideBeInit}; if it is a real ban, check ${ugc}.`,
  },
  {
    id: 'discord-help',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'How do I get install help?',
    a: a('Open Support after purchase with your order email, Windows version and Valorant build number. Staff walk through loader setup live.'),
  },
  {
    id: 'server-types',
    topic: 'plans',
    icon: 'faqServerModes',
    q: 'Do tiers work on the map, Unrated and custom layers matches?',
    a: `Yes—${lite} and ${pro} include presets for the map, Unrated and custom layers matches in the portal. Tune ESP distance, aim FOV and smoothing before your first Unrated match session or POI push.`,
  },
  {
    id: 'zoom-hack',
    topic: 'esp',
    icon: 'faqZoomHack',
    q: 'Which feature set includes FOV Hack?',
    a: `FOV Hack ships on ${lite} and carries through ${pro}. A wider field of view helps in Unrated match fights and open-field Unrated, but keep it near the default range so the server does not flag it.`,
    scopes: ['lite'],
  },
  {
    id: 'loot-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What does spike and utility timer and ability ESP highlight?',
    a: `Ring countdowns, supply crates, incap markeres, and loot you filter by type or distance. Lite and Pro both include awareness modules; the ${guideEsp} shows how to keep the HUD readable.`,
    scopes: ['lite', 'pro'],
  },
  {
    id: 'private-cheats',
    topic: 'safety',
    icon: 'faqPrivateCheats',
    q: 'What are private Valorant hacks?',
    a: a('Private means per-user keys and maintained builds—not public zip packs. Valorant Hacks ships portal delivery for ESP, aim assist and radar tiers.'),
  },
  {
    id: 'faq-more',
    topic: 'all',
    icon: 'faqMore',
    q: 'Where is the full FAQ?',
    a: `This site includes landing FAQs and per-page sections. See the ${faqPage} for all product, cheat and blog answers—or read ${blog} for deep guides.`,
  },
];

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    ['status', 'after-buy', 'ban-risk', 'platforms', 'license-move', 'products-page'].includes(f.id),
  );
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== 'all');
}

/** Shared FAQ block copy + filters (home, /faq/, products, blog). */
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'Before you buy',
  title: 'Questions we get a lot',
  subtitle: 'Filter by topic if you want: plans, ESP, scripts, setup, or ban risk.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'scripts',
  'safety',
  'products',
  'blog',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Short answers for this page. Full list lives on the FAQ.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const general = siteFaqs.filter(
    (f) =>
      !f.scopes &&
      ['setup', 'safety', 'plans', 'esp', 'scripts'].includes(f.topic),
  );
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const tierCompare = siteFaqs.filter((f) =>
    ['rank-lite-vs-pro', 'compare-plans', 'patch-ready', 'be-update'].includes(f.id),
  );

  const combined =
    kind === 'tier'
      ? [...scoped, ...tierCompare, ...general.slice(0, 8)]
      : [...scoped, ...general.slice(0, 6)];

  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: 'blog-guide-start',
      topic: 'blog',
      icon: 'faqBlogGuideStart',
      q: 'Should I use The Range before live Unrated or Competitive?',
      a: a('No. Private match admin tools like dev-only debug toggles only work for admins on servers you own or moderate. Live-server play needs separate Valorant hacks from hacksvalorant.net tiers—and carries ban risk.'),
    },
    {
      id: 'blog-guide-tier',
      topic: 'blog',
      icon: 'faqBlogGuideTier',
      q: 'Which feature set matches this guide?',
      a: `ESP and radar guides → ${lite}. Script and recoil control guides → ${pro}. Farm helpers and Skin preview topics → ${skin}.`,
    },
    {
      id: 'blog-guide-status',
      topic: 'blog',
      icon: 'faqBlogGuideStatus',
      q: 'Is this guide still valid after a patch?',
      a: a('Check the article date and the live status banner. Patch-day articles note when modules change—status channel has the latest build notes after each Valorant update or major patch.'),
    },
  ],
  Setup: [
    {
      id: 'blog-setup-loader',
      topic: 'blog',
      icon: 'faqBlogSetupLoader',
      q: 'Where do I download the loader?',
      a: a('Only from your buyer portal after checkout—not from third-party links in comments or DMs.'),
    },
    {
      id: 'blog-setup-lobby',
      topic: 'blog',
      icon: 'faqBlogSetupLobby',
      q: 'Should I test on a private server or The Range first?',
      a: a('Yes. Load conservative presets in The Range or Deathmatch before busy matchmaking. Tune aim FOV, smoothing, and ESP distance over a few sessions.'),
    },
  ],
  Features: [
    {
      id: 'blog-features-modules',
      topic: 'blog',
      icon: 'faqBlogGuideTier',
      q: 'Are all modules in this article on every access level?',
      a: `No. Lite is ESP, radar, and FOV only. ${pro} adds script, movement assist, and recoil control macros. ${skin} is a separate cosmetic utility. Check the compare table before checkout.`,
    },
  ],
  Updates: [
    {
      id: 'blog-updates-be',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'How fast do builds update after a game patch?',
      a: `Combat tiers share the same patch pipeline once the build is verified. Do not launch until the banner is green—see the ${guidePatch}.`,
    },
  ],
  Troubleshooting: [
    {
      id: 'blog-trouble-be',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'Is a Security error always a ban?',
      a: a('No. Start with Valorant repair, a Vanguard reinstall and a clean restart. A ban message names the account or hardware; startup errors usually do not.'),
    },
  ],
  Security: [
    {
      id: 'blog-sec-be',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'Does this article guarantee patch-ready status?',
      a: a('No article replaces the live status banner. Patch-ready is a point-in-time label—stop if status shows updating or detected.'),
    },
  ],
};

const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: 'blog-default-1',
    topic: 'blog',
    icon: 'faqBlogDefault1',
    q: 'Are blog guides official product documentation?',
    a: `Articles explain workflows and link to ${lite}, ${pro}, utilities, and ${productsHub}. Feature lists on product pages are authoritative for checkout.`,
  },
  {
    id: 'blog-default-2',
    topic: 'blog',
    icon: 'faqBlogDefault2',
    q: 'Need help applying this guide?',
    a: a('Open Support with your order email and the article slug. Staff reference the same portal presets mentioned in guides.'),
  },
  {
    id: 'blog-default-3',
    topic: 'blog',
    icon: 'faqBlogDefault3',
    q: 'Will settings in this article work next patch?',
    a: a('Re-check status after every Valorant update. Portal presets update with patch notes—reload configs instead of copying old sliders.'),
  },
];

export function getBlogFaqs(tag: string, slug: string): SiteFaqItem[] {
  const troubleshooting =
    slug === 'security-error' ? (blogTopicFaqs.Troubleshooting ?? []) : [];
  const topicFaqs = [...troubleshooting, ...(blogTopicFaqs[tag] ?? [])];
  const slugHints: SiteFaqItem[] = [];

  if (
    slug === 'valorant-hacks-features' ||
    slug.includes('map-hack') ||
    slug.includes('esp') ||
    slug.includes('radar') ||
    slug.includes('zoom')
  ) {
    slugHints.push({
      id: 'blog-slug-esp',
      topic: 'esp',
      icon: 'faqBlogSlugEsp',
      q: 'Which feature set covers ESP and radar from this article?',
      a: `${lite} includes Player ESP, spike and utility timer and ability ESP, radar and FOV hack. ${pro} adds aim assist on the same overlay stack.`,
    });
  }
  if (
    slug === 'valorant-hacks-features' ||
    slug.includes('script') ||
    slug.includes('strafe') ||
    slug.includes('recoil control') ||
    slug.includes('aim')
  ) {
    slugHints.push({
      id: 'blog-slug-scripts',
      topic: 'scripts',
      icon: 'faqBlogSlugScripts',
      q: 'Which feature set includes the script and recoil control modules in this article?',
      a: `${pro} ships Script, movement assist, Target priority and Recoil control macros. ${lite} is ESP and radar only.`,
    });
  }
  if (slug.includes('hwid') || slug.includes('ban') || slug.includes('be')) {
    slugHints.push({
      id: 'blog-slug-hwid',
      topic: 'products',
      icon: 'faqBlogSlugHwid',
      q: 'Does this article replace HWID or account recovery products?',
      a: `Recovery and Riot Vanguard guides complement ${hwid} and ${ugc}—read product pages for workflow scope and realistic outcomes.`,
    });
  }
  if (slug.includes('stream')) {
    slugHints.push({
      id: 'blog-slug-stream',
      topic: 'esp',
      icon: 'faqStreamProof',
      q: 'Does stream-proof mode hide everything from OBS?',
      a: `It hides the cheat overlay on supported capture methods. Always record a local test with your exact OBS scene first—see the ${guideStream}.`,
    });
  }
  if (slug.includes('skin')) {
    slugHints.push({
      id: 'blog-slug-skin',
      topic: 'products',
      icon: 'faqSkinChanger',
      q: 'Do other players see my changed skins?',
      a: `No. ${skin} is a local preview on your client; other players see your real inventory.`,
    });
  }

  return [...slugHints, ...topicFaqs, ...defaultBlogFaqs].slice(0, 8);
}

export const compareRows = [
  { feature: 'Player ESP (boxes, names, health)', icon: 'comparePlayerEsp' as const, lite: true, pro: true },
  { feature: 'Skeleton ESP', icon: 'skeletonEsp' as const, lite: true, pro: true },
  { feature: 'spike & utility ESP', icon: 'lootEsp' as const, lite: true, pro: true },
  { feature: 'Radar overlay', icon: 'compareMinimapHack' as const, lite: true, pro: true },
  { feature: 'FOV Hack', icon: 'compareZoomHack' as const, lite: true, pro: true },
  { feature: 'Stream Proof overlay', icon: 'compareStreamproof' as const, lite: true, pro: true },
  { feature: 'Cloud config backup', icon: 'compareCloudBackup' as const, lite: true, pro: true },
  { feature: 'Script', icon: 'featureScript' as const, lite: false, pro: true },
  { feature: 'movement assist (smoothed)', icon: 'softAim' as const, lite: false, pro: true },
  { feature: 'Target priority (head / chest / body)', icon: 'boneSelect' as const, lite: false, pro: true },
  { feature: 'Aim FOV circle & target selector', icon: 'compareTargetSelector' as const, lite: false, pro: true },
  { feature: 'Recoil control macros / Timing precision', icon: 'noCombo' as const, lite: false, pro: true },
  { feature: 'Recoil profiles (Vandal, Phantom, Operator)', icon: 'stepCrosshair' as const, lite: false, pro: true },
  { feature: 'Trigger Bot', icon: 'triggerBot' as const, lite: false, pro: true },
];
