/**
 * Single source of truth for Epoxlab's company and portfolio data.
 *
 * User-facing copy rules: plain language, no long dashes, no jargon.
 * Product descriptions here are taken from each product's own site copy.
 * Do not invent claims: payment reviewers read this page against the
 * product sites, and a mismatch is what gets an account flagged.
 */

export const COMPANY = {
  name: "Epoxlab",
  legalName: "Epoxlab, LLC",
  domain: "epoxlab.com",
  url: "https://epoxlab.com",
  tagline: "Software that does the boring half.",

  /** The one-liner. Marketing voice. */
  mission:
    "Epoxlab builds software that does the parts of a job nobody should have to do twice.",

  /**
   * Long form, written for payment and platform review. Covers the four
   * things a reviewer looks for: what is sold, who buys it, how it is
   * billed, and how it is delivered.
   */
  descriptionLong:
    "Epoxlab is a software studio. We build products that do the parts of a job nobody should have to do twice, across marketing and content production. The people who use them are small businesses, marketing teams, and independent creators, and each product is sold on its own website on a monthly subscription billed by card through Stripe. Access arrives instantly in the browser or as a licensed desktop download, and anyone can cancel from their own billing page at any time.",

  founded: "2026",

  /** One address for everything: support, billing, privacy, legal, press. */
  email: "hello@epoxlab.com",

  /**
   * TODO(founder): replace with the registered address on the LLC filing.
   * Stripe and every legal page below need the real one before launch.
   */
  address: {
    line1: "[Registered address]",
    line2: "",
    city: "[City]",
    region: "[State]",
    postal: "[ZIP]",
    country: "United States",
  },

  social: {
    x: "https://x.com/iamfurqanalii",
    linkedin: "https://linkedin.com/in/iamfurqanalii",
    handle: "@iamfurqanalii",
  },
} as const;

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
  delivery: "Web app" | "macOS app";
  /** How it is sold. */
  billing: "Monthly subscription" | "Subscription and credit packs" | "One time licence";
  status: "Live" | "In development";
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

export const PRINCIPLES = [
  {
    n: "01",
    title: "Ship the whole thing",
    body: "A tool that stops at the interesting part is a demo. Every product here handles the boring ninety percent too: the billing, the retries, the timezone, the failure that happens at 3am.",
  },
  {
    n: "02",
    title: "Small teams, real revenue",
    body: "No product gets built to be impressive. It gets built because somebody was paying to have the problem solved badly, and would rather pay us to solve it well.",
  },
  {
    n: "03",
    title: "Own the hard part",
    body: "The generation engines, the schedulers, and the render workers are ours. Buying that layer means renting your margin and your roadmap from somebody else.",
  },
  {
    n: "04",
    title: "Cancel in one click",
    body: "Every subscription is self serve, month to month, and cancellable from the customer's own billing page. Nobody has to email us to leave.",
  },
];
