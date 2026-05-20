// Single source of truth for HLTYBeings paid plans.
// Edit prices, features, and copy here — the entire site updates.

export type PlanId = "free" | "family" | "family_plus" | "annual";
export type Cadence = "month" | "year" | "forever";

export interface CoachingLimit {
  /** WhatsApp Q&A allowance (e.g. "5 questions / month within 24h"). */
  whatsapp: string;
  /** Voice / video call allowance. */
  calls: string;
  /** Top-up pricing for going beyond the cap. */
  topUp: string;
}

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  emoji: string;
  /** Display price in INR rupees (integer). Set to 0 for Free. */
  priceInr: number;
  cadence: Cadence;
  /** Optional original price for "save X" badges. */
  comparePriceInr?: number;
  badge?: string;            // "Most popular", "Best value"
  highlight?: boolean;       // visually emphasised on grids
  ctaText: string;           // button label
  /** Short list shown on the pricing card. */
  features: string[];
  /** What this tier is best for — used on landing pages. */
  bestFor: string;
  tone: "mint" | "primary" | "berry" | "sun";
  /** Coaching usage limits + top-ups. */
  coaching: CoachingLimit;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free Starter Script",
    tagline: "The exact 4-message script for tonight.",
    emoji: "✉️",
    priceInr: 0,
    cadence: "forever",
    ctaText: "Get the free script",
    features: [
      "📡 Trend Radar headlines (no scripts)",
      "✨ 1 Good News story / month",
      "🎭 2 Slang of the Week terms",
      "🛡️ Gatekeeper search — 5 lookups / month",
      "✉️ The 4-message starter script (Hindi + English)",
      "🎴 12 free Playcards + Day 1 of every Guide",
    ],
    bestFor: "Parents who want a small, real win in the next 10 minutes — no subscription.",
    tone: "mint",
    coaching: {
      whatsapp: "—",
      calls: "—",
      topUp: "Upgrade to Family for coach access",
    },
  },
  {
    id: "family",
    name: "Family",
    tagline: "Your weekly parenting intelligence drop.",
    emoji: "👨‍👩‍👧",
    priceInr: 499,
    cadence: "month",
    badge: "Most popular",
    highlight: true,
    ctaText: "Start Family on WhatsApp",
    features: [
      "📡 Weekly Trend Radar alert + monthly PDF",
      "✨ Friday Good News digest, every week",
      "🎭 Culture Decoder — slang, creators, games, music",
      "🛡️ Unlimited Gatekeeper search + write reviews",
      "👥 1 Parent Circle room (your country + age band)",
      "🎴 All Playcards, full Guides, all printables",
      "💬 5 WhatsApp questions / month (24-hr reply)",
    ],
    bestFor: "Families who want a clear weekly rhythm + safe-list lookups + community.",
    tone: "primary",
    coaching: {
      whatsapp: "5 questions / mo · within 24 h",
      calls: "—",
      topUp: "₹99 per extra question",
    },
  },
  {
    id: "family_plus",
    name: "Family+",
    tagline: "1:1 coaching when it matters.",
    emoji: "💎",
    priceInr: 1999,
    cadence: "month",
    ctaText: "Start Family+ on WhatsApp",
    features: [
      "Everything in Family",
      "📡 Trend Radar push alerts (your child's age band)",
      "👥 All Parent Circle rooms + live monthly call",
      "🎤 Founder AMA (monthly, members-only)",
      "🛡️ Verified-reviewer badge on Gatekeeper",
      "💬 20 WhatsApp questions / mo · same-day priority",
      "📞 2 × 15-min coach calls / month",
      "📜 Custom Family Tech Agreement",
    ],
    bestFor: "Parents in the middle of a real situation — high-risk symptom, addiction signs, or post-incident recovery.",
    tone: "berry",
    coaching: {
      whatsapp: "20 questions / mo · same-day",
      calls: "2 × 15-min calls / mo",
      topUp: "₹299 / extra question · ₹799 / extra 30-min call",
    },
  },
  {
    id: "annual",
    name: "Annual Saver",
    tagline: "Family+ for a year.",
    emoji: "🎁",
    priceInr: 17990,
    comparePriceInr: 23988,
    cadence: "year",
    badge: "Best value · save 2 months",
    ctaText: "Get Annual Saver",
    features: [
      "Everything in Family+",
      "12 months coaching at the price of 10",
      "📞 3 × 15-min calls / mo + 2 × 30-min video / yr",
      "📊 Quarterly family routine review",
      "🔒 Lock-in this year's price (no rate hikes)",
      "🎯 Same coach all year — continuity for your child",
    ],
    bestFor: "Committed families who want price-lock and the deeper quarterly reviews.",
    tone: "sun",
    coaching: {
      whatsapp: "30 questions / mo · same-day",
      calls: "3 × 15-min / mo + 2 × 30-min video / yr",
      topUp: "₹299 / extra question · ₹799 / extra 30-min call",
    },
  },
];

export const PAID_PLANS = PLANS.filter((p) => p.id !== "free");

export function getPlan(id: PlanId): Plan {
  const p = PLANS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown plan ${id}`);
  return p;
}

export function isPaidPlan(id: PlanId): boolean {
  return id !== "free";
}

/** ₹499 → "₹499", ₹14990 → "₹14,990" */
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function cadenceLabel(c: Cadence): string {
  if (c === "month") return "/mo";
  if (c === "year") return "/yr";
  return "";
}

/** Per-month equivalent for annual plans, used in "₹X/mo billed yearly" copy. */
export function effectiveMonthly(plan: Plan): number | null {
  if (plan.cadence !== "year" || plan.priceInr === 0) return null;
  return Math.round(plan.priceInr / 12);
}

// ---- Crisis Pack (one-time SKU, separate from subscription tiers) -------
// Modeled outside PLANS so the comparison matrix and recommendation engine
// stay focused on recurring tiers.

export interface CrisisPack {
  id: "crisis_pack";
  name: string;
  tagline: string;
  emoji: string;
  priceInr: number;
  /** "One-time payment" copy for the price label. */
  cadenceLabel: string;
  ctaText: string;
  /** Bullet list of what's included. */
  includes: string[];
  /** Real-life situations this pack is built for. */
  bestFor: string[];
}

export const CRISIS_PACK: CrisisPack = {
  id: "crisis_pack",
  name: "Crisis Pack",
  tagline: "When something just happened — and you need a real plan, fast.",
  emoji: "🆘",
  priceInr: 2999,
  cadenceLabel: "one-time · 7-day intensive",
  ctaText: "Start Crisis Pack on WhatsApp",
  includes: [
    "Same-day WhatsApp response (within 4 hours, 9am–9pm IST)",
    "7-day intensive — unlimited WhatsApp messages with a parent coach",
    "1× private 30-minute video call (booked in 24 hours)",
    "Custom written action plan (PDF) after your intake call",
    "Full Family+ content access for 14 days",
    "Emergency scripts pack: police complaint, school letter, doctor referral list",
    "Follow-up message on day 14 — what's working, what to keep",
  ],
  bestFor: [
    "Caught child in sextortion / blackmail / strangers in DMs",
    "Severe gaming addiction signs — locked doors, missed school, mood swings",
    "Found self-harm / viral challenge content on the device",
    "Exam-season meltdown linked to phone or game use",
    "Post-incident recovery — child was bullied, doxxed or scammed",
    "You don't want a subscription — just one expert, one week",
  ],
};

export function formatCrisisPackPrice(): string {
  return formatInr(CRISIS_PACK.priceInr);
}

// ---- Write This For Me (one-time micro-SKU) -----------------------------
// Designed as a low-commitment entry SKU. Anchors Family ₹499/mo as the
// obvious upgrade ("you got 1 script for ₹299, get unlimited for ₹499").

export interface WriteThisForMePack {
  id: "write_this_for_me";
  name: string;
  tagline: string;
  emoji: string;
  priceInr: number;
  cadenceLabel: string;
  ctaText: string;
  includes: string[];
  bestFor: string[];
  /** SLA copy shown on the form. */
  deliveryWindow: string;
}

export const WRITE_THIS_FOR_ME: WriteThisForMePack = {
  id: "write_this_for_me",
  name: "Write This For Me",
  tagline: "One real script. Written by a human coach. Delivered in 6 hours.",
  emoji: "✍️",
  priceInr: 299,
  cadenceLabel: "one-time · 1 script",
  ctaText: "Get my script for ₹299",
  deliveryWindow: "6 hours · written by a real HLTYBeings coach",
  includes: [
    "1 word-for-word WhatsApp script for your exact situation",
    "Hindi + English versions, ready to forward to your child",
    "A 30-second 'why this works' note so you say it with confidence",
    "1 follow-up message to send the next morning",
    "Coach reviews your situation in detail — no AI shortcut",
  ],
  bestFor: [
    "You don't want a subscription — just one perfect message",
    "Tonight's bedtime fight, this weekend's screen battle",
    "First conversation about porn, vaping, or a viral challenge",
    "What to text the school / coach / other parent",
    "Apology you owe your child but don't know how to write",
  ],
};

export function formatWriteThisPrice(): string {
  return formatInr(WRITE_THIS_FOR_ME.priceInr);
}

/**
 * Comparison matrix for /plans and /why-upgrade.
 * Each row = a feature. Cell = which tiers include it.
 */
export interface FeatureRow {
  label: string;
  group:
    | "Trend Radar"
    | "Good News"
    | "Culture Decoder"
    | "Gatekeeper"
    | "Parent Circle"
    | "Toolkit"
    | "Coaching limits";
  tiers: Record<PlanId, boolean | string>;
}

export const FEATURE_MATRIX: FeatureRow[] = [
  // Trend Radar
  { label: "Weekly Trend Radar alert", group: "Trend Radar", tiers: { free: "Headlines only", family: "Full + scripts", family_plus: "Full + push notify", annual: "Full + push notify" } },
  { label: "Monthly Trend Report PDF", group: "Trend Radar", tiers: { free: false, family: true, family_plus: true, annual: true } },
  { label: "Resurfacing-challenge alerts", group: "Trend Radar", tiers: { free: false, family: true, family_plus: "Push", annual: "Push" } },
  // Good News
  { label: "Friday Good News digest", group: "Good News", tiers: { free: "1 / month", family: "Weekly", family_plus: "Weekly", annual: "Weekly" } },
  { label: "Parent of the Week story", group: "Good News", tiers: { free: false, family: true, family_plus: true, annual: true } },
  { label: "Hopeful research drops", group: "Good News", tiers: { free: false, family: "Monthly", family_plus: "Monthly", annual: "Monthly" } },
  // Culture Decoder
  { label: "Slang of the Week", group: "Culture Decoder", tiers: { free: "2 / week", family: "All 5", family_plus: "All 5 + history", annual: "All 5 + history" } },
  { label: "Creator / Game / Music briefs", group: "Culture Decoder", tiers: { free: "Preview", family: "Full", family_plus: "Full + age-personalised", annual: "Full + age-personalised" } },
  { label: "Meme translator", group: "Culture Decoder", tiers: { free: false, family: true, family_plus: true, annual: true } },
  // Gatekeeper
  { label: "Show / game / app rating search", group: "Gatekeeper", tiers: { free: "5 / month", family: "Unlimited", family_plus: "Unlimited + request priority", annual: "Unlimited + request priority" } },
  { label: "Community parent reviews", group: "Gatekeeper", tiers: { free: "Read", family: "Read + write", family_plus: "Verified badge", annual: "Verified badge" } },
  { label: "Request-a-rating queue", group: "Gatekeeper", tiers: { free: false, family: "Standard", family_plus: "Priority", annual: "Priority" } },
  // Parent Circle
  { label: "Country + age cohort rooms", group: "Parent Circle", tiers: { free: false, family: "1 room", family_plus: "All rooms", annual: "All rooms" } },
  { label: "Live monthly Parent Circle call", group: "Parent Circle", tiers: { free: false, family: "Recording (7-day delay)", family_plus: "Live + recording", annual: "Live + recording" } },
  { label: "Founder AMA", group: "Parent Circle", tiers: { free: false, family: false, family_plus: true, annual: true } },
  { label: "Streak leaderboard", group: "Parent Circle", tiers: { free: "Personal only", family: "Cohort", family_plus: "Global + cohort", annual: "Global + cohort" } },
  // Toolkit
  { label: "Playcards", group: "Toolkit", tiers: { free: "12 cards", family: "All 24+", family_plus: "All 24+ + monthly drops", annual: "All 24+ + monthly drops" } },
  { label: "Day-by-day Guides", group: "Toolkit", tiers: { free: "Day 1 only", family: "All days", family_plus: "All days", annual: "All days" } },
  { label: "Printables & wallpapers", group: "Toolkit", tiers: { free: "2 of 6", family: "All + monthly drops", family_plus: "All + monthly drops", annual: "All + monthly drops" } },
  { label: "Personalised assessment plan", group: "Toolkit", tiers: { free: "Score only", family: "Full plan", family_plus: "Full plan", annual: "Full plan" } },
  // Coaching limits
  { label: "WhatsApp Q&A", group: "Coaching limits", tiers: { free: false, family: "5 / mo · 24-hr reply", family_plus: "20 / mo · same day", annual: "30 / mo · same day" } },
  { label: "Voice / video calls", group: "Coaching limits", tiers: { free: false, family: false, family_plus: "2 × 15-min / mo", annual: "3 × 15-min / mo + 2 × 30-min / yr" } },
  { label: "Top-up rate (extra question)", group: "Coaching limits", tiers: { free: "—", family: "₹99", family_plus: "₹299", annual: "₹299" } },
  { label: "Top-up rate (extra 30-min call)", group: "Coaching limits", tiers: { free: "—", family: "—", family_plus: "₹799", annual: "₹799" } },
];
