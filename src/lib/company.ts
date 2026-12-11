/**
 * Single source of truth for Epoxlab's company and portfolio data.
 *
 * User-facing copy rules: plain language, short sentences, no long dashes,
 * no jargon. If a ten year old would not get it, rewrite it.
 * Product descriptions here are taken from each product's own site copy.
 * Do not invent claims: payment reviewers read this page against the
 * product sites, and a mismatch is what gets an account flagged.
 */

export const COMPANY = {
  name: "Epoxlab",
  legalName: "Epoxlab, LLC",
  domain: "epoxlab.com",
  url: "https://epoxlab.com",
  tagline: "Beautiful software for companies.",

  /** The one-liner. Marketing voice. */
  mission:
    "We make beautiful software for companies. CRMs, dashboards, web apps, Mac apps and phone apps.",

  /**
   * Long form, written for payment and platform review. Covers the four
   * things a reviewer looks for: what is sold, who buys it, how it is
   * billed, and how it is delivered.
   */
  descriptionLong:
    "Epoxlab is a small software studio. We design and build software for companies, like the influencer CRM the skincare brand MIXSOON runs on and the CRM Gangnam Medical Concierge's team works in. We also built nine software products. HardLaunch, Skedwave, ScreenShow and BetterSearch are each sold on their own website and paid by card through Stripe. You get access right away, in the browser or as a Mac download, and subscriptions can be cancelled any time from your own billing page. EscapeCouch, a push-up game for iPhone, is free on the App Store and sells an optional yearly founder pass. YummySEO checks websites for search problems for free and sells credit packs for AI reviews and reports. Both are paid by card through Stripe. YummyOrange is a free, open-source Mac app. RecordPOV and Goyo AI are free phone apps that are not out yet.",

  founded: "2026",

  /** One address for everything: support, billing, privacy, legal, press. */
  email: "hello@epoxlab.com",

  /**
   * Registered address of the Delaware LLC: the registered agent's office,
   * as shown in Stripe Atlas. `region` is the full state name because the
   * terms read "the laws of the State of {region}".
   */
  address: {
    line1: "131 Continental Dr",
    line2: "Suite 305",
    city: "Newark",
    region: "Delaware",
    postal: "19713",
    country: "United States",
  },

  social: {
    x: "https://x.com/iamfurqanalii",
    linkedin: "https://linkedin.com/in/iamfurqanalii",
    handle: "@iamfurqanalii",
  },
} as const;

/** Both street lines on one line, for sentences and structured data. */
export const STREET_ADDRESS = [COMPANY.address.line1, COMPANY.address.line2]
  .filter(Boolean)
  .join(", ");

export type Product = {
  slug: string;
  name: string;
  url: string;
  domain: string;
  /** Short label shown on the card. */
  tagline: string;
  /** One paragraph, taken from the product's own site. */
  description: string;
  /** How the customer gets it. */
  delivery: "Web app" | "macOS app" | "iPhone app" | "iPhone and Android app";
  /** How it is sold. */
  billing:
    | "Monthly subscription"
    | "Subscription and credit packs"
    | "One time licence"
    | "Free app and yearly pass"
    | "Free and credit packs"
    | "Free and open source"
    | "Free";
  /** Support email, for a product whose support is by email, not a help page. */
  support?: string;
  /** "Coming soon" is built and waiting on launch; "In development" is still being built. */
  status: "Live" | "Coming soon" | "In development";
  /** Draft products are hidden until real copy exists for them. */
  draft?: boolean;
  /** Two or three words, used for the index list. */
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "hardlaunch",
    name: "HardLaunch",
    url: "https://hardlaunch.com",
    domain: "hardlaunch.com",
    tagline: "Turn one creator video into twenty.",
    description:
      "HardLaunch swaps a new face and a new language into an existing creator video while keeping the demo, the script, and the timing identical. Teams use it to run one shoot across dozens of ad variants. Billing is metered on the seconds a face is actually on screen, so a long product demo costs a fraction of a talking head.",
    delivery: "Web app",
    billing: "Subscription and credit packs",
    status: "Live",
    category: "Video production",
  },
  {
    slug: "skedwave",
    name: "Skedwave",
    url: "https://skedwave.com",
    domain: "skedwave.com",
    tagline: "Schedule once. Post everywhere.",
    description:
      "Skedwave plans, schedules, and auto publishes short form video to TikTok from one calendar, with the timezone handling and failure reporting that spreadsheets and phone reminders never give you. Instagram and more are next.",
    delivery: "Web app",
    billing: "Monthly subscription",
    status: "Live",
    category: "Publishing",
  },
  {
    slug: "screenshow",
    name: "ScreenShow",
    url: "https://screenshow.app",
    domain: "screenshow.app",
    tagline: "Screen recordings that look shot, not captured.",
    description:
      "A macOS screen recorder that adds auto pan with motion blur, smart zooms, and cinematic backdrops while you record. Makers use it for product demos, launch videos, and tutorials that would otherwise need an editor and a weekend.",
    delivery: "macOS app",
    billing: "Monthly subscription",
    status: "Live",
    category: "Screen capture",
  },
  {
    slug: "bettersearch",
    name: "BetterSearch",
    url: "https://bettersearch.0to-1.com",
    domain: "bettersearch.0to-1.com",
    tagline: "A Spotlight replacement that finds the actual file.",
    description:
      "A 3.9MB macOS search bar built on a five layer engine: fuzzy matching, semantic search, real file thumbnails, and results that appear as you type. It opens on the same keystroke you already use and returns your apps and documents instead of build artifacts.",
    delivery: "macOS app",
    billing: "One time licence",
    status: "Live",
    category: "Productivity",
  },
  {
    slug: "escapecouch",
    name: "EscapeCouch",
    url: "https://escapecouch.com",
    domain: "escapecouch.com",
    tagline: "Your next high score is a workout.",
    description:
      "A push-up game for iPhone. Every push-up is real exercise, and you chase a high score while you do them. Play alone, challenge a friend live, or send a Beat my score challenge they can play later. No gym and no equipment, just your phone and some floor. The app is free on the App Store. Before paid hosting launches, a yearly founder pass for unlimited challenge hosting is sold by card through Stripe, with a full refund within 7 days of your paid access starting. Friends always join free.",
    delivery: "iPhone app",
    billing: "Free app and yearly pass",
    support: "support@escapecouch.com",
    status: "Live",
    category: "Fitness game",
  },
  {
    slug: "yummyseo",
    name: "YummySEO",
    url: "https://yummyseo.com",
    domain: "yummyseo.com",
    tagline: "Let Google and AI find and recommend your site.",
    description:
      "Audit your site free. YummySEO checks up to 100 pages, with no account needed, and finds broken pages, weak titles and pages search engines can't index. AI reviews and reports use credits you buy by card through Stripe, and the price of each run is shown before you start it. There is also a free, open-source Claude Code plugin that finds the searches your competitor has a page for and you don't.",
    delivery: "Web app",
    billing: "Free and credit packs",
    support: "ali@yummyorange.com",
    status: "Live",
    category: "SEO",
  },
  {
    slug: "yummyorange",
    name: "YummyOrange",
    url: "https://yummyorange.com",
    domain: "yummyorange.com",
    tagline: "Convert, edit or shrink a file while you drag it.",
    description:
      "A free, open-source Mac menu bar app. Start dragging a file, press Shift, Command or Option, and a wheel opens under the pointer. Drop the file on the wheel to convert it, edit a PDF's text, compress it or trim it. Files never leave the Mac, and the new file is saved next to the original. Runs on macOS 13 or later on Apple silicon.",
    delivery: "macOS app",
    billing: "Free and open source",
    support: "ali@yummyorange.com",
    status: "Live",
    category: "File tools",
  },
  {
    slug: "recordpov",
    name: "RecordPOV",
    url: "https://recordpov.app",
    domain: "recordpov.app",
    tagline: "See a viral Reel? Roast it.",
    description:
      "Record your reaction right on top of a video. On Android, paste the link to an Instagram Reel. On iPhone, pick a clip from Photos. Then hit Record and talk while it plays. Captions are made on your phone, and your recordings and drafts stay on your device. Completely free, with no subscription. The iPhone app is waiting on App Store review and Android is coming soon.",
    delivery: "iPhone and Android app",
    billing: "Free",
    status: "Coming soon",
    category: "Reaction videos",
  },
  {
    slug: "goyoai",
    name: "Goyo AI",
    url: "https://goyoai.app",
    domain: "goyoai.app",
    tagline: "They change numbers. You block the pattern.",
    description:
      "An iPhone app for spam calls that keep coming from new numbers. You choose the first digits the numbers share, and Goyo blocks every number that starts with them, using the iPhone's own call blocking. An Always allow list keeps important callers ringing. Optional AI reviews notes you type about a suspicious call. It never listens to calls. Goyo is free, still in development and not on the App Store yet. The website has a browser demo.",
    delivery: "iPhone app",
    billing: "Free",
    status: "In development",
    category: "Call blocking",
  },
  // TODO(founder): these two need one honest line each before they go live.
  // Flip draft to false once the copy below is real.
  {
    slug: "viralme",
    name: "ViralMe",
    url: "https://viralme.today",
    domain: "viralme.today",
    tagline: "",
    description: "",
    delivery: "Web app",
    billing: "Monthly subscription",
    status: "In development",
    draft: true,
    category: "",
  },
  {
    slug: "friday",
    name: "Fr-iday",
    url: "https://fr-iday.com",
    domain: "fr-iday.com",
    tagline: "",
    description: "",
    delivery: "Web app",
    billing: "Monthly subscription",
    status: "In development",
    draft: true,
    category: "",
  },
];

/** Everything with real copy. This is what the site renders. */
export const LIVE_PRODUCTS = PRODUCTS.filter((p) => !p.draft);

/** Costs nothing: no plan, pass or credits to buy. */
export function isFree(p: Product) {
  return p.billing === "Free" || p.billing === "Free and open source";
}

/** Free to use, with something optional to buy. */
function isFreeToStart(p: Product) {
  return p.billing === "Free app and yearly pass" || p.billing === "Free and credit packs";
}

/** Products you pay for, free ones with paid extras, fully free ones, and ones not out yet. */
export const PAID_PRODUCTS = LIVE_PRODUCTS.filter((p) => !isFree(p) && !isFreeToStart(p));
export const FREE_TO_START_PRODUCTS = LIVE_PRODUCTS.filter(isFreeToStart);
export const FREE_PRODUCTS = LIVE_PRODUCTS.filter(isFree);
export const UPCOMING_PRODUCTS = LIVE_PRODUCTS.filter((p) => p.status !== "Live");

/** schema.org operatingSystem for each way a product is delivered. */
export const OPERATING_SYSTEM: Record<Product["delivery"], string> = {
  "Web app": "Web browser",
  "macOS app": "macOS",
  "iPhone app": "iOS",
  "iPhone and Android app": "iOS, Android",
};

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** Small counts as words ("five"), bigger ones as digits. */
export function countWord(n: number) {
  return NUMBER_WORDS[n] ?? String(n);
}

/** Product names as a plain list: "A", "A and B", "A, B and C". */
export function listNames(products: Product[]) {
  const names = products.map((p) => p.name);
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

export type Client = {
  slug: string;
  name: string;
  /**
   * The client's own public website. Never the software we built for them.
   * Left out when a client is named generically and shows no link.
   */
  url?: string;
  domain?: string;
  /** Who they are, in a few words. */
  kind: string;
  /** What we built for them, in plain words. */
  built: string;
  tags: string[];
  /**
   * Screenshot under /public. Real client data must never be readable in it:
   * blur and scramble it first, or use the app's own sample data.
   */
  shot?: { src: string; width: number; height: number; alt: string };
  /** Hidden until real details exist. */
  draft?: boolean;
};

export const CLIENTS: Client[] = [
  {
    slug: "mixsoon",
    name: "MIXSOON",
    url: "https://mixsoon.co.kr",
    domain: "mixsoon.co.kr",
    kind: "Korean skincare brand",
    built:
      "The CRM their influencer team runs on. It finds creators, emails them, handles contracts and shipping, and tracks every video they post.",
    tags: ["Influencer CRM", "Web app"],
    shot: {
      src: "/work/mixsoon-crm.webp",
      width: 2912,
      height: 1676,
      alt: "MIXSOON's influencer CRM. Creator names, photos and emails are blurred.",
    },
  },
  {
    slug: "gangnam-concierge",
    name: "Gangnam Medical Concierge",
    url: "https://gangnammedicalconcierge.com",
    domain: "gangnammedicalconcierge.com",
    kind: "Medical concierge in Seoul",
    built:
      "The CRM their whole team works in. Patients, bookings, travel, payments and staff, all in one place, on desktop and phone.",
    tags: ["Patient CRM", "Web app", "Mobile"],
    shot: {
      src: "/work/gangnam-crm.png",
      width: 1440,
      height: 900,
      alt: "Gangnam Medical Concierge's CRM calendar, shown with sample data.",
    },
  },
  // Named generically on purpose: no business name or website.
  {
    slug: "us-medspas",
    name: "Medspas in the USA",
    kind: "Our newest client",
    built:
      "One platform for their clinics: online booking, checkout, patient charts and inventory, all in one place. We're setting it up now.",
    tags: ["Clinic platform", "Onboarding now"],
  },
];

/** Clients with real details. This is what the site renders. */
export const LIVE_CLIENTS = CLIENTS.filter((c) => !c.draft);

export const PRINCIPLES = [
  {
    n: "01",
    title: "It looks great",
    body: "People use software they like. Every screen we make is clean, fast and easy to read.",
  },
  {
    n: "02",
    title: "It actually works",
    body: "Not a demo. The boring parts are done too: logins, payments, emails and backups.",
  },
  {
    n: "03",
    title: "You talk to the builder",
    body: "No account managers and no middlemen. You message the people writing your code.",
  },
  {
    n: "04",
    title: "Cancel any time",
    body: "Our product plans are month to month. Cancel from your own billing page. No email needed.",
  },
];
