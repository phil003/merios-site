/**
 * /pricing — the plan sheet and the price chart, as data.
 *
 * Every word and figure comes from the shipped page (page.tsx before the
 * Open Sky port, Nov 25, 2026): the table rows became the three plan cards,
 * the comparison paragraph became the chart. Prices are held in cents so the
 * toggle's equivalents are computed, not typed. When the price changes, edit
 * BILLING, the Merios row of PRICE_CHART, and every "$79" in page.tsx (H1,
 * prose, FAQ, metadata, JSON-LD).
 */

export type BillingId = "annual" | "monthly" | "weekly";

export type Billing = {
  label: string;
  /** Price per period, in US cents. */
  cents: number;
  per: string;
};

export const BILLING_ORDER: readonly BillingId[] = ["annual", "monthly", "weekly"];

export const BILLING: Record<BillingId, Billing> = {
  annual: { label: "Annual", cents: 7900, per: "/ year" },
  monthly: { label: "Monthly", cents: 1299, per: "/ month" },
  weekly: { label: "Weekly", cents: 499, per: "/ week" },
};

export type Screen = {
  src: string;
  alt: string;
};

export const PLAN_SHEET = {
  eyebrow: "Free and Plus",
  /** Rendered as the H2's italic word. */
  heading: "Plans",
  toggleLabel: "Billing period for Merios Plus",
  caption:
    "Prices in US dollars, as on the US App Store. The App Store shows the price for your country, and that figure governs if it differs from this page.",
  columns: ["Plan", "Price", "What you get"],
  /** Shown above each app screen: the screens hold example data. */
  screenTag: "Example data",
  free: {
    name: "Merios",
    price: "Free",
    note: "for good",
    lead: "Your daily scores, and your blood values typed in by hand.",
    features: [
      "Your Sleep, Activity and Zen scores, every day",
      "Markers entered by hand, each in its range",
      "Your latest lab report, every value in its range",
      "Morning check-in, weekly challenge and Breathe",
      "Reports already written stay readable",
    ],
    screen: {
      src: "/images/v2/screens/today-free.jpg",
      alt: "The Merios Today screen on the free plan, example data: 7h24 of sleep, heart rate variability 64 ms and a recovery score of 75, with the Readiness reading blurred and marked Plus.",
    } satisfies Screen,
  },
  plus: {
    name: "Merios Plus",
    trial: "3-day free trial",
    trialElsewhere: "Trial on annual only",
    includes: "Everything in Merios, plus:",
    features: [
      "Your lab reports scanned, from a PDF or a photo",
      "Your Readiness each morning, and the detail behind every score",
      "Blood in depth: each value next to its last, trends and systems",
      "Your PhenoAge biological age",
      "Your 7-day score, the patterns in your days and the monthly report",
    ],
    screen: {
      src: "/images/v2/screens/blood-panel.jpg",
      alt: "The Merios blood panel screen, example data: 38 of 42 markers inside the lab's ranges, grouped into 6 systems, with Kidney open.",
    } satisfies Screen,
  },
  lab: {
    name: "Blood work",
    price: "Not included",
    lead: "You arrange it; Merios reads it.",
    costs: [
      { amount: "$0", note: "Often, when your doctor orders the panel and insurance covers it." },
      { amount: "$60–$300", note: "Roughly, for a direct‑to‑consumer panel." },
    ],
    /** What happens to the panel: Merios reads it, you check the values. */
    screen: {
      src: "/images/v2/screens/scan-check.jpg",
      alt: "The Merios scan review screen, example data: 42 markers read from a Quest Diagnostics report, 1 unit to confirm.",
    } satisfies Screen,
  },
} as const;

// ─── The chart: what each price buys ───────────────────────────────────────
// Competitor list prices exactly as the page's own prose cites them.

export type ChartMark =
  /** Merios Plus itself: reads panels you already have. */
  | { kind: "reads"; from: number; to: number }
  /** Your own panel on top, $0 to about $300. */
  | { kind: "ownPanel"; from: number; to: number }
  /** A price range that includes the blood draw. */
  | { kind: "draw"; from: number; to: number }
  /** A single price that includes the blood draw. */
  | { kind: "drawPoint"; at: number }
  /** A membership price before any test is bought. */
  | { kind: "membership"; at: number };

export type ChartRow = {
  name: string;
  note: string;
  marks: readonly ChartMark[];
};

export const PRICE_CHART = {
  scaleMax: 1400,
  ticks: [0, 250, 500, 750, 1000, 1250],
  legend: {
    reads: "Reads panels you already have",
    draw: "Blood draw included",
    ownPanel: "Plus your own panel",
    membership: "Membership, tests extra",
  },
  rows: [
    {
      name: "Merios Plus",
      note: "$79 a year, + $0 to ~$300 for your own panel",
      marks: [
        { kind: "reads", from: 0, to: 79 },
        { kind: "ownPanel", from: 79, to: 379 },
      ],
    },
    {
      name: "SiPhox Health",
      note: "About $99 to $245 per kit, draw included",
      marks: [{ kind: "draw", from: 99, to: 245 }],
    },
    {
      name: "Function Health",
      note: "$365 a year, two panels included",
      marks: [{ kind: "drawPoint", at: 365 }],
    },
    {
      name: "InsideTracker",
      note: "$149 membership, then $489 to $1,305 bundles",
      marks: [
        { kind: "membership", at: 149 },
        { kind: "draw", from: 489, to: 1305 },
      ],
    },
  ] satisfies readonly ChartRow[],
  caption:
    "List prices in US dollars, as checked on Nov 24, 2026. The scale runs from $0 to $1,400.",
} as const;

// ─── The watch side (two-paths P1, 26/11/2026) ────────────────────────────
// What a morning read of recovery and sleep costs with each option. Prices
// read at the source on Nov 26, 2026 (US, before tax); re-read them, and the
// date in `caption`, whenever this block is edited.

export type WatchRow = {
  name: string;
  what: string;
  price: string;
  note: string;
  merios?: boolean;
  sources?: readonly { label: string; href: string }[];
};

export const WATCH_COMPARE = {
  eyebrow: "The watch side",
  title: "Recovery and sleep,",
  titleEm: "without new hardware",
  lead: "If what you want is a morning read of your recovery, sleep and stress, here is what each option asks you to buy. Merios reads the Apple Watch you already wear.",
  rows: [
    {
      name: "Merios",
      what: "The Apple Watch you already wear",
      price: "$0",
      note: "The daily scores are free, for good. Merios Plus, $79 a year, adds the detail behind them and your blood tests over time.",
      merios: true,
    },
    {
      name: "Livity",
      what: "Your watch, read through Apple Health",
      price: "$99.99 a year",
      note: "Free to start. Advanced scores and the AI coach are in Livity Pro, $99.99 a year on the US App Store.",
      sources: [
        { label: "App Store", href: "https://apps.apple.com/us/app/livity-sleep-health-tracker/id6498938838" },
        { label: "livity-app.com", href: "https://livity-app.com/apple-health" },
      ],
    },
    {
      name: "WHOOP One",
      what: "A WHOOP band, included with the membership",
      price: "from $199 a year",
      note: "The entry membership. WHOOP Peak starts at $239 a year.",
      sources: [
        { label: "whoop.com, One", href: "https://www.whoop.com/us/en/one/" },
        { label: "whoop.com, Peak", href: "https://www.whoop.com/us/en/peak/" },
      ],
    },
    {
      name: "Oura Ring 5",
      what: "A ring to buy, then a membership",
      price: "from $299, + $69.99 a year",
      note: "The ring is $299 to $399 depending on the finish. The membership, $5.99 a month or $69.99 a year, unlocks the full daily insights.",
      sources: [
        { label: "ouraring.com, rings", href: "https://ouraring.com/store/rings" },
        { label: "ouraring.com, membership", href: "https://ouraring.com/membership" },
      ],
    },
  ] satisfies readonly WatchRow[],
  caption:
    "US prices before tax, as listed on November 26, 2026. Sellers change their prices: their own page governs. WHOOP, Oura and Livity are trademarks of their owners.",
} as const;
