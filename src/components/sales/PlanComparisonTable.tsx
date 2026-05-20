import { Fragment, useEffect, useState } from "react";
import {
  CalendarClock,
  MessageSquare,
  ShieldCheck,
  HeartHandshake,
  BadgeCheck,
  Check,
  Minus,
  Sparkles,
  ChevronDown,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PLANS, type PlanId } from "@/data/plans";
import { useVisitorPrefs, recommendedPlanId } from "@/lib/visitor-prefs";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { toast } from "sonner";

type AgeBand = "5-7" | "8-10" | "11-13" | "14-17";

const AGE_BANDS: { id: AgeBand; label: string }[] = [
  { id: "5-7", label: "Ages 5–7" },
  { id: "8-10", label: "Ages 8–10" },
  { id: "11-13", label: "Ages 11–13" },
  { id: "14-17", label: "Ages 14–17" },
];

function ageToBand(age?: number): AgeBand {
  if (!age || age < 8) return "5-7";
  if (age <= 10) return "8-10";
  if (age <= 13) return "11-13";
  return "14-17";
}

/**
 * Sample weekly routine per plan × age band. Each entry is a 5-bullet preview
 * of what an actual week looks like — concrete, parent-recognisable.
 */
type SampleWeek = {
  weekday: string; // "Mon–Fri" summary
  weekend: string; // weekend rhythm
  bullets: string[];
};

const SAMPLE_WEEK: Record<PlanId, Record<AgeBand, SampleWeek>> = {
  free: {
    "5-7": {
      weekday: "Read the starter script · try 1 Playcard",
      weekend: "Browse Awareness Hub for 10 min",
      bullets: [
        "1 starter script: 'no screens at the table'",
        "1 free Playcard: outdoor 10-min swap",
        "Day 1 of the Sleep Reset guide",
        "Habit streak tracker (manual)",
        "Optional: WhatsApp us a question",
      ],
    },
    "8-10": {
      weekday: "Try 1 talk script + Day 1 of a guide",
      weekend: "Read the Awareness Hub together",
      bullets: [
        "Starter script: 'iPad in living room only'",
        "1 free Playcard: 20-min movement swap",
        "Day 1 of Gaming Reset (read-only)",
        "Sample routine PDF (1 of 6)",
        "Streak tracker for 1 habit",
      ],
    },
    "11-13": {
      weekday: "Read the Insta starter script",
      weekend: "Walk through the Age Map together",
      bullets: [
        "Starter script: 'phone in kitchen at night'",
        "1 free Playcard: phone-free meal",
        "Day 1 of the Social Media guide",
        "Sample Family Tech Agreement (generic)",
        "Manual habit streak",
      ],
    },
    "14-17": {
      weekday: "Read the BGMI / late-night starter script",
      weekend: "Skim the Trend Radar archive",
      bullets: [
        "Starter script: 'gaming stops at 10pm'",
        "1 free Playcard: study-block boundary",
        "Day 1 of the Late-Night Gaming guide",
        "Sample routine PDF",
        "Streak tracker (1 habit)",
      ],
    },
  },
  family: {
    "5-7": {
      weekday: "Mon–Fri: 30-min screen cap · 1 outdoor block",
      weekend: "Saturday family Playcard challenge",
      bullets: [
        "Mon: Read book before any screen",
        "Tue: 20-min outdoor swap (Playcard #4)",
        "Wed: Co-watch + 'pause and ask' script",
        "Thu: Sleep Reset Day 3 (no screens 60 min before bed)",
        "Sun: 15-min weekly check-in via WhatsApp",
      ],
    },
    "8-10": {
      weekday: "Mon–Fri: 45-min screen + study + movement block",
      weekend: "Saturday gaming reset · Sunday family meeting",
      bullets: [
        "Mon: 'Save-point exit' rule for tablet games",
        "Wed: 7-Day Gaming Reset Day 3",
        "Fri: Insta-prep script (you read, child practices)",
        "Sat: Outdoor 60-min block + 1 Playcard",
        "Sun: WhatsApp check-in with the team",
      ],
    },
    "11-13": {
      weekday: "Mon–Fri: 1-hr screen + study/sleep guardrails",
      weekend: "Sat: phone basket at meals · Sun: weekly review",
      bullets: [
        "Mon: Insta script — 'who can DM you?'",
        "Tue: Phone-charges-in-kitchen routine starts",
        "Wed: Family Tech Agreement v1 signed",
        "Fri: BGMI/Free Fire boundary script",
        "Sun: WhatsApp Q&A on this week's slips",
      ],
    },
    "14-17": {
      weekday: "Mon–Fri: study-block + late-night gaming cap",
      weekend: "Trust-building Sunday conversation",
      bullets: [
        "Mon: 10pm gaming stop, charger out of room",
        "Wed: Snap/Insta privacy walk-through script",
        "Thu: Day 3 of Late-Night Reset guide",
        "Sat: 1 hour 'phone-free' family slot",
        "Sun: WhatsApp the team — what worked?",
      ],
    },
  },
  family_plus: {
    "5-7": {
      weekday: "Coach-tuned routine + weekly 15-min call",
      weekend: "Coach-suggested family activity",
      bullets: [
        "Mon: Coach reviews your week, sends 3 fixes",
        "Tue–Thu: Personalised script per situation",
        "Wed: 15-min coach call — your child by name",
        "Sat: Coach-picked Playcard for your kid",
        "Anytime: URGENT line if something happens",
      ],
    },
    "8-10": {
      weekday: "1:1 coach + same-day WhatsApp replies",
      weekend: "Coach call + weekend reset plan",
      bullets: [
        "Mon: Coach reviews last week's slips with you",
        "Tue: Custom gaming-reset plan for your child",
        "Wed: 15-min call — adjust the routine",
        "Fri: Trend Radar alert if needed (age band)",
        "Sun: Coach replies same-day to weekend questions",
      ],
    },
    "11-13": {
      weekday: "Custom Insta/Snap plan + same-day support",
      weekend: "Sat: coach-led family conversation prompt",
      bullets: [
        "Mon: Coach builds custom social-media plan",
        "Wed: 15-min call with you (and child if helpful)",
        "Thu: Custom Family Tech Agreement",
        "Fri: Trend alert if a viral challenge hits",
        "Sun: URGENT coach reply in 15 min if needed",
      ],
    },
    "14-17": {
      weekday: "Coach handles late-night & autonomy questions",
      weekend: "Trust-rebuild conversation script",
      bullets: [
        "Mon: Coach reviews last week's gaming hours",
        "Wed: 15-min call — autonomy negotiation",
        "Fri: Custom 'phone in own room?' decision script",
        "Sat: Coach-built post-incident or reset plan",
        "Sun: Same-day WhatsApp on weekend slips",
      ],
    },
  },
  annual: {
    "5-7": {
      weekday: "Everything in Family+ · price-locked all year",
      weekend: "Quarterly deep-dive routine review",
      bullets: [
        "All of Family+ above, every week",
        "Q1: Quarterly routine review (60 min)",
        "Free 30-min video session (2 / year)",
        "Year-long price-lock — no rate hikes",
        "Same coach for the whole year (continuity)",
      ],
    },
    "8-10": {
      weekday: "Family+ rhythm with quarterly recalibration",
      weekend: "Quarterly video review with your coach",
      bullets: [
        "All of Family+ each week",
        "Quarterly review: routine vs. real life",
        "2 free 30-min video sessions / year",
        "Same coach all year — no re-explaining",
        "Price locked — predictable family budget",
      ],
    },
    "11-13": {
      weekday: "Family+ + scheduled quarterly check-ins",
      weekend: "Deep-dive video session twice a year",
      bullets: [
        "Everything Family+ delivers each week",
        "Quarterly: review what's working, what's not",
        "2 free 30-min video sessions",
        "Continuity: one coach who knows your child",
        "Locked price even if rates change mid-year",
      ],
    },
    "14-17": {
      weekday: "Family+ depth + multi-year continuity",
      weekend: "Quarterly recap video with your coach",
      bullets: [
        "All Family+ support, weekly",
        "Quarterly recap: trust, autonomy, hours",
        "2 free 30-min video sessions / year",
        "Same coach all year — crucial for teens",
        "Year-long price lock + first dibs on new tools",
      ],
    },
  },
};


/**
 * Daily time-block budget per age band. Screen cap shifts per plan
 * (free = no cap; paid plans tighten gradually). Other blocks are age-driven.
 */
type TimeBlock = { key: string; label: string; emoji: string; mins: number };

const SCREEN_MINS_BY_BAND: Record<AgeBand, number> = {
  "5-7": 30,
  "8-10": 45,
  "11-13": 60,
  "14-17": 90,
};
const SCREEN_PLAN_MULTIPLIER: Record<PlanId, number> = {
  free: 1.6, // honest baseline (no cap enforced)
  family: 1.0,
  family_plus: 0.85,
  annual: 0.85,
};

const BASE_BLOCKS_BY_BAND: Record<AgeBand, Omit<TimeBlock, "key">[]> = {
  "5-7": [
    { label: "Outdoor play", emoji: "⚽", mins: 60 },
    { label: "Study / reading", emoji: "📚", mins: 20 },
    { label: "Wind-down", emoji: "🌙", mins: 45 },
  ],
  "8-10": [
    { label: "Outdoor play", emoji: "⚽", mins: 60 },
    { label: "Study / homework", emoji: "📚", mins: 45 },
    { label: "Wind-down", emoji: "🌙", mins: 45 },
  ],
  "11-13": [
    { label: "Outdoor / sport", emoji: "🏃", mins: 60 },
    { label: "Study block", emoji: "📚", mins: 75 },
    { label: "Wind-down", emoji: "🌙", mins: 30 },
  ],
  "14-17": [
    { label: "Outdoor / sport", emoji: "🏃", mins: 45 },
    { label: "Study block", emoji: "📚", mins: 90 },
    { label: "Wind-down", emoji: "🌙", mins: 30 },
  ],
};

function timeBlocksFor(planId: PlanId, band: AgeBand): TimeBlock[] {
  const screenMins = Math.round(
    SCREEN_MINS_BY_BAND[band] * SCREEN_PLAN_MULTIPLIER[planId],
  );
  return [
    { key: "screen", label: "Screen / gaming", emoji: "🎮", mins: screenMins },
    ...BASE_BLOCKS_BY_BAND[band].map((b) => ({ ...b, key: b.label })),
  ];
}

function fmtMins(mins: number) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h} hr` : `${h}h ${m}m`;
}

const ORDER: PlanId[] = ["free", "family", "family_plus", "annual"];

const SAVED_KEY = "rooted.savedRoutines.v1";
type SavedRoutine = {
  planId: PlanId;
  planName: string;
  band: AgeBand;
  bandLabel: string;
  savedAt: number;
};
function loadSaved(): SavedRoutine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as SavedRoutine[]) : [];
  } catch {
    return [];
  }
}
function persistSaved(list: SavedRoutine[]) {
  try {
    window.localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  } catch {
    /* quota / private mode — silent */
  }
}
type OutcomeRow = {
  label: string;
  /** What the parent gets in everyday language. */
  parentLine: string;
  values: Record<PlanId, boolean | string>;
};

type OutcomeGroup = {
  id: string;
  title: string;
  blurb: string;
  icon: typeof CalendarClock;
  rows: OutcomeRow[];
};

const GROUPS: OutcomeGroup[] = [
  {
    id: "trend",
    title: "Trend Radar",
    blurb: "We watch the new + resurfacing dangers so you don't have to.",
    icon: ShieldCheck,
    rows: [
      {
        label: "Weekly Trend Radar alert",
        parentLine: "What's spreading in your child's age band — every Tuesday.",
        values: { free: "Headlines only", family: "Full + scripts", family_plus: "Full + push notify", annual: "Full + push notify" },
      },
      {
        label: "Resurfacing-challenge alerts",
        parentLine: "Old viral challenges that come back around (Blue Whale, Momo, choking).",
        values: { free: false, family: true, family_plus: "Push", annual: "Push" },
      },
      {
        label: "Monthly Trend Report PDF",
        parentLine: "One scrollable doc you can forward to your spouse or your kid's school.",
        values: { free: false, family: true, family_plus: true, annual: true },
      },
    ],
  },
  {
    id: "good-news",
    title: "Good News Weekly",
    blurb: "Every Friday: 3 wins, 1 hopeful study, 1 real parent's story. So you don't only hear bad news.",
    icon: HeartHandshake,
    rows: [
      {
        label: "Friday Good News digest",
        parentLine: "Counters the doom-scroll. Sent at 7pm IST every Friday.",
        values: { free: "1 / month", family: "Weekly", family_plus: "Weekly", annual: "Weekly" },
      },
      {
        label: "Parent of the Week story",
        parentLine: "A real parent's win — what they tried, what worked.",
        values: { free: false, family: true, family_plus: true, annual: true },
      },
      {
        label: "Hopeful research drops",
        parentLine: "Studies that show what's improving — not just what's broken.",
        values: { free: false, family: "Monthly", family_plus: "Monthly", annual: "Monthly" },
      },
    ],
  },
  {
    id: "culture",
    title: "Culture Decoder",
    blurb: "Slang, creators, games, music — what your kid is into right now.",
    icon: Sparkles,
    rows: [
      {
        label: "Slang of the Week",
        parentLine: "Decode the words your child uses — Hindi, English, Hinglish.",
        values: { free: "2 / week", family: "All 5", family_plus: "All 5 + history", annual: "All 5 + history" },
      },
      {
        label: "Creator / Game / Music briefs",
        parentLine: "Who your child follows. What's trending in their world.",
        values: { free: "Preview", family: "Full", family_plus: "Full + age-personalised", annual: "Full + age-personalised" },
      },
      {
        label: "Meme translator",
        parentLine: "Send a screenshot, get a parent-friendly explainer.",
        values: { free: false, family: true, family_plus: true, annual: true },
      },
    ],
  },
  {
    id: "gatekeeper",
    title: "Gatekeeper Ratings",
    blurb: "Search any show, game, app — get a 30-second parent verdict.",
    icon: ShieldCheck,
    rows: [
      {
        label: "Show / game / app rating search",
        parentLine: "Before you say yes. Risk score, age band, parent script.",
        values: { free: "5 / month", family: "Unlimited", family_plus: "Unlimited + request priority", annual: "Unlimited + request priority" },
      },
      {
        label: "Community parent reviews",
        parentLine: "What other Indian parents have actually seen.",
        values: { free: "Read", family: "Read + write", family_plus: "Verified badge", annual: "Verified badge" },
      },
      {
        label: "Request-a-rating queue",
        parentLine: "Can't find a title? Submit it — rated within a week.",
        values: { free: false, family: "Standard", family_plus: "Priority", annual: "Priority" },
      },
    ],
  },
  {
    id: "circle",
    title: "Parent Circle",
    blurb: "Country + age cohort rooms. You're not the only one figuring this out.",
    icon: HeartHandshake,
    rows: [
      {
        label: "Country + age cohort rooms",
        parentLine: "Match with parents whose kids are in the same age band.",
        values: { free: false, family: "1 room", family_plus: "All rooms", annual: "All rooms" },
      },
      {
        label: "Live monthly Parent Circle call",
        parentLine: "60-min Zoom — coach-moderated, real questions answered.",
        values: { free: false, family: "Recording (7-day delay)", family_plus: "Live + recording", annual: "Live + recording" },
      },
      {
        label: "Founder AMA",
        parentLine: "Members-only, monthly. Ask anything.",
        values: { free: false, family: false, family_plus: true, annual: true },
      },
    ],
  },
  {
    id: "routine",
    title: "Daily routine that sticks",
    blurb: "Predictable evenings instead of nightly negotiations.",
    icon: CalendarClock,
    rows: [
      {
        label: "Personalised 30-day routine",
        parentLine: "School, study, screen, sleep — calibrated to your child's age.",
        values: {
          free: "Sample only",
          family: "Full plan",
          family_plus: "Full + weekly tune-ups",
          annual: "Full + quarterly review",
        },
      },
      {
        label: "Habit streaks & weekly check-ins",
        parentLine: "See progress at a glance, catch slips early.",
        values: { free: true, family: true, family_plus: true, annual: true },
      },
      {
        label: "Routine recalibration",
        parentLine: "Plan adjusts as exams, holidays and tantrums happen.",
        values: { free: false, family: "Monthly", family_plus: "Anytime", annual: "Anytime" },
      },
    ],
  },
  {
    id: "scripts",
    title: "Talk scripts for hard moments",
    blurb: "Know exactly what to say tonight — no more frozen silences.",
    icon: MessageSquare,
    rows: [
      {
        label: "WhatsApp / Insta / Snap conversation scripts",
        parentLine: "Word-for-word lines for the conversation you've been avoiding.",
        values: {
          free: "1 starter script",
          family: "Full library",
          family_plus: "Full + custom for your child",
          annual: "Full + custom for your child",
        },
      },
      {
        label: "Family Tech Agreement",
        parentLine: "A signed contract everyone in the house agrees to.",
        values: { free: false, family: "Generic template", family_plus: "Custom", annual: "Custom" },
      },
      {
        label: "Hindi + English versions",
        parentLine: "Use the language your child actually responds to.",
        values: { free: true, family: true, family_plus: true, annual: true },
      },
    ],
  },
  {
    id: "control",
    title: "Control tools without bans",
    blurb: "Replace screen time with structured alternatives — no fights.",
    icon: ShieldCheck,
    rows: [
      {
        label: "Playcards (tap-flip habit decks)",
        parentLine: "Quick activities to swap in when the iPad is taken away.",
        values: {
          free: "12 cards",
          family: "All 24+",
          family_plus: "All 24+ + new monthly",
          annual: "All 24+ + new monthly",
        },
      },
      {
        label: "Day-by-day Guides",
        parentLine: "7-day reset plans for gaming, sleep, screens.",
        values: {
          free: "Day 1 only",
          family: "All days",
          family_plus: "All days",
          annual: "All days",
        },
      },
      {
        label: "Printables & calm wallpapers",
        parentLine: "Stick on the fridge. Set on the iPad. Visible reminders.",
        values: {
          free: "2 of 6",
          family: "All + monthly drops",
          family_plus: "All + monthly drops",
          annual: "All + monthly drops",
        },
      },
      {
        label: "Trend Radar alerts",
        parentLine: "We tell you when a new viral challenge hits your child's age band.",
        values: { free: false, family: false, family_plus: true, annual: true },
      },
    ],
  },
  {
    id: "coaching",
    title: "A real human in your corner",
    blurb: "When something happens at 11pm, you're not Googling alone.",
    icon: HeartHandshake,
    rows: [
      {
        label: "WhatsApp Q&A with the team",
        parentLine: "Ask anything; we reply with a script + next step.",
        values: {
          free: false,
          family: "5 / mo · 24h",
          family_plus: "20 / mo · same day",
          annual: "30 / mo · same day",
        },
      },
      {
        label: "Voice / video coach calls",
        parentLine: "When typing isn't enough — talk to your dedicated coach.",
        values: {
          free: false,
          family: false,
          family_plus: "2 × 15-min / mo",
          annual: "3 × 15-min / mo + 2 × 30-min / yr",
        },
      },
      {
        label: "Dedicated 1:1 parent coach",
        parentLine: "Same coach every time. Knows your child's name and history.",
        values: { free: false, family: false, family_plus: true, annual: true },
      },
      {
        label: "Top-up: extra question",
        parentLine: "Hit your limit? Pay-per-use, no upgrade required.",
        values: { free: "—", family: "₹99", family_plus: "₹299", annual: "₹299" },
      },
      {
        label: "Top-up: extra 30-min call",
        parentLine: "Add a longer session when something needs deeper work.",
        values: { free: "—", family: "—", family_plus: "₹799", annual: "₹799" },
      },
      {
        label: "Crisis-line priority response",
        parentLine: "Coach replies in 15 min when you message URGENT.",
        values: { free: false, family: false, family_plus: true, annual: true },
      },
    ],
  },
  {
    id: "value",
    title: "Trust & value",
    blurb: "Cancel anytime. We refund the rest, no questions.",
    icon: BadgeCheck,
    rows: [
      {
        label: "7-day no-questions refund",
        parentLine: "Try it. Hate it? Full refund.",
        values: { free: true, family: true, family_plus: true, annual: true },
      },
      {
        label: "Price-lock for the year",
        parentLine: "We can't raise your price even if rates change.",
        values: { free: false, family: false, family_plus: false, annual: true },
      },
      {
        label: "Free 30-min video sessions",
        parentLine: "Deeper conversations when WhatsApp isn't enough.",
        values: { free: false, family: false, family_plus: false, annual: "2 / year" },
      },
    ],
  },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span
        className="inline-grid size-7 place-items-center rounded-full bg-mint/60 text-mint-foreground"
        aria-label="Included"
      >
        <Check className="size-4" />
      </span>
    );
  if (value === false)
    return (
      <span
        className="inline-grid size-7 place-items-center rounded-full bg-muted text-muted-foreground/40"
        aria-label="Not included"
      >
        <Minus className="size-4" />
      </span>
    );
  return (
    <span className="inline-block rounded-full bg-card px-2 py-0.5 text-[11px] font-bold text-foreground shadow-sm">
      {value}
    </span>
  );
}

export function PlanComparisonTable() {
  const prefs = useVisitorPrefs();
  const hasPrefs = !!(prefs.childAge || (prefs.concerns && prefs.concerns.length));
  // "Best for you" highlight: use scan recommendation when present, else default to Family.
  const bestForYouId: PlanId = hasPrefs ? recommendedPlanId(prefs) : "family";
  const bestPlan = PLANS.find((p) => p.id === bestForYouId)!;

  // Sample-week expansion state (one band, all 4 plan columns).
  const [band, setBand] = useState<AgeBand>(() => ageToBand(prefs.childAge));
  const [openPlan, setOpenPlan] = useState<PlanId | null>(null);
  const toggle = (id: PlanId) => setOpenPlan((cur) => (cur === id ? null : id));

  // Saved routines (localStorage-backed, per device).
  const [saved, setSaved] = useState<SavedRoutine[]>([]);
  useEffect(() => {
    setSaved(loadSaved());
  }, []);
  const isSaved = (planId: PlanId, b: AgeBand) =>
    saved.some((r) => r.planId === planId && r.band === b);
  const toggleSave = (planId: PlanId, b: AgeBand) => {
    const plan = PLANS.find((p) => p.id === planId)!;
    const bandLabel = AGE_BANDS.find((x) => x.id === b)?.label ?? b;
    let next: SavedRoutine[];
    if (isSaved(planId, b)) {
      next = saved.filter((r) => !(r.planId === planId && r.band === b));
      toast.success("Routine removed", { description: `${plan.name} · ${bandLabel}` });
    } else {
      next = [
        ...saved,
        { planId, planName: plan.name, band: b, bandLabel, savedAt: Date.now() },
      ];
      toast.success("Routine saved to this device", {
        description: `${plan.name} · ${bandLabel} — revisit anytime, no signup.`,
      });
    }
    setSaved(next);
    persistSaved(next);
  };

  return (
    <div className="overflow-hidden rounded-3xl border-2 border-border/60 bg-card shadow-pop">
      {/* HEADER ROW (sticky on horizontal scroll via overflow wrapper) */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b-2 border-border/60 bg-muted/30">
              <th className="w-[34%] p-4 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Outcome
              </th>
              {ORDER.map((id) => {
                const p = PLANS.find((x) => x.id === id)!;
                const isBest = id === bestForYouId;
                return (
                  <th
                    key={id}
                    className={cn(
                      "relative p-4 text-center align-bottom font-display text-sm font-bold text-foreground",
                      isBest && "bg-primary-soft/70",
                    )}
                  >
                    {isBest && (
                      <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                        <Sparkles className="size-3" /> Best for you
                      </span>
                    )}
                    <div className="mt-1 flex flex-col items-center gap-0.5">
                      <span className="text-xl leading-none">{p.emoji}</span>
                      <span>{p.name}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {p.priceInr === 0
                          ? "Free"
                          : p.cadence === "year"
                            ? `₹${p.priceInr.toLocaleString("en-IN")}/yr`
                            : `₹${p.priceInr.toLocaleString("en-IN")}/mo`}
                      </span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <Fragment key={group.id}>
                  {/* Group header */}
                  <tr key={`g-${group.id}`} className="bg-primary-soft/40">
                    <td colSpan={ORDER.length + 1} className="px-4 pb-2 pt-5">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Icon className="size-4" />
                        </span>
                        <div>
                          <p className="font-display text-base font-bold text-foreground">
                            {group.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{group.blurb}</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                  {/* Outcome rows */}
                  {group.rows.map((row) => (
                    <tr
                      key={`${group.id}-${row.label}`}
                      className="border-b border-border/30 last:border-0"
                    >
                      <td className="p-3 align-top">
                        <p className="text-sm font-bold text-foreground">{row.label}</p>
                        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                          {row.parentLine}
                        </p>
                      </td>
                      {ORDER.map((id) => (
                        <td
                          key={id}
                          className={cn(
                            "p-3 text-center align-middle",
                            id === bestForYouId && "bg-primary-soft/30",
                          )}
                        >
                          <Cell value={row.values[id]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              );
            })}

            {/* SAMPLE WEEK — toggle row per plan */}
            <tr className="bg-mint/20">
              <td colSpan={ORDER.length + 1} className="px-4 pb-2 pt-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mint-foreground text-mint">
                      <CalendarClock className="size-4" />
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-foreground">
                        See a sample week for your child
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Tap any plan below to expand a real week — adjusted for the age band.
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap gap-1.5"
                    role="radiogroup"
                    aria-label="Child age band"
                  >
                    {AGE_BANDS.map((b) => {
                      const active = b.id === band;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setBand(b.id)}
                          className={cn(
                            "rounded-full border-2 px-3 py-1 text-xs font-bold transition",
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border/60 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                          )}
                        >
                          {b.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </td>
            </tr>

            {/* Per-plan toggle buttons row */}
            <tr className="border-b border-border/30 bg-mint/10">
              <td className="p-3 align-middle">
                <p className="text-sm font-bold text-foreground">Sample weekly routine</p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                  Tap a column to expand a real week.
                </p>
              </td>
              {ORDER.map((id) => {
                const isOpen = openPlan === id;
                const isBest = id === bestForYouId;
                return (
                  <td
                    key={id}
                    className={cn(
                      "p-2 text-center align-middle",
                      isBest && "bg-primary-soft/30",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(id)}
                      aria-expanded={isOpen}
                      aria-controls={`sample-week-${id}`}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border-2 px-3 py-1.5 text-[11px] font-bold transition",
                        isOpen
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border/60 bg-card text-foreground hover:border-primary/50",
                      )}
                    >
                      {isOpen ? "Hide week" : "See week"}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                  </td>
                );
              })}
            </tr>

            {/* Expanded sample-week panel (full-width across all columns) */}
            {openPlan && (
              <tr className="bg-card">
                <td colSpan={ORDER.length + 1} className="p-0">
                  <div
                    id={`sample-week-${openPlan}`}
                    className="m-3 rounded-2xl border-2 border-primary/20 bg-primary-soft/30 p-5"
                  >
                    {(() => {
                      const plan = PLANS.find((p) => p.id === openPlan)!;
                      const week = SAMPLE_WEEK[openPlan][band];
                      const blocks = timeBlocksFor(openPlan, band);
                      const bandLabel =
                        AGE_BANDS.find((b) => b.id === band)?.label ?? band;
                      const savedNow = isSaved(openPlan, band);
                      return (
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-display text-lg font-bold text-foreground">
                              <span className="mr-1">{plan.emoji}</span>
                              {plan.name} · sample week
                            </p>
                            <span className="rounded-full bg-card px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                              {bandLabel}
                            </span>
                          </div>

                          {/* Daily time-block budget */}
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Estimated daily time blocks
                            </p>
                            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                              {blocks.map((b) => (
                                <div
                                  key={b.key}
                                  className="flex items-center gap-2 rounded-xl bg-card p-2.5"
                                >
                                  <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-base">
                                    {b.emoji}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-bold text-foreground">
                                      {b.label}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground">
                                      ~{fmtMins(b.mins)} / day
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl bg-card p-3">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                Mon–Fri rhythm
                              </p>
                              <p className="mt-1 text-sm font-semibold text-foreground">
                                {week.weekday}
                              </p>
                            </div>
                            <div className="rounded-xl bg-card p-3">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                Weekend
                              </p>
                              <p className="mt-1 text-sm font-semibold text-foreground">
                                {week.weekend}
                              </p>
                            </div>
                          </div>
                          <ol className="flex flex-col gap-2">
                            {week.bullets.map((b, i) => (
                              <li
                                key={b}
                                className="flex items-start gap-3 rounded-xl bg-card p-3"
                              >
                                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground">
                                  {i + 1}
                                </span>
                                <span className="text-sm text-foreground">{b}</span>
                              </li>
                            ))}
                          </ol>

                          {/* Actions: WhatsApp start + save to device */}
                          <div className="flex flex-col gap-2 border-t border-border/40 pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <WhatsAppButton
                              size="default"
                              label="Start with this sample week on WhatsApp"
                              className="rounded-full"
                            />
                            <button
                              type="button"
                              onClick={() => toggleSave(openPlan, band)}
                              aria-pressed={savedNow}
                              className={cn(
                                "inline-flex items-center justify-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-bold transition",
                                savedNow
                                  ? "border-mint-foreground bg-mint/40 text-mint-foreground"
                                  : "border-border/60 bg-card text-foreground hover:border-primary/50",
                              )}
                            >
                              {savedNow ? (
                                <>
                                  <BookmarkCheck className="size-4" /> Saved to this device
                                </>
                              ) : (
                                <>
                                  <Bookmark className="size-4" /> Save this routine
                                </>
                              )}
                            </button>
                          </div>

                          <p className="text-[11px] text-muted-foreground">
                            Sample only — your real plan is recalibrated after the AI Risk Scan and your first coach reply.
                            Saved routines stay on this device (no signup, no cloud sync).
                          </p>
                        </div>
                      );
                    })()}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* "Best for you" footer note */}
      <div className="flex flex-col items-start gap-2 border-t-2 border-primary/15 bg-primary-soft/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          <Sparkles className="mr-1 inline size-3.5 -translate-y-0.5 text-primary" />
          {hasPrefs ? (
            <>
              Highlighted column is what we'd recommend based on your scan
              {prefs.riskBand ? ` (${prefs.riskBand} band` : ""}
              {prefs.childAge ? `, age ${prefs.childAge})` : prefs.riskBand ? ")" : ""}.
            </>
          ) : (
            <>
              Most parents start on <strong className="text-foreground">{bestPlan.name}</strong>.
              Run the <a href="/risk-scan" className="font-bold text-primary underline-offset-2 hover:underline">AI Risk Scan</a> for a personalised pick.
            </>
          )}
        </p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          ⚡ 7-day refund · Cancel anytime
        </p>
      </div>
    </div>
  );
}
