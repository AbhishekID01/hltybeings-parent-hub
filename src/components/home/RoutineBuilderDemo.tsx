import { useMemo, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

type AgeBand = "3-6" | "7-10" | "11-13" | "14-17";
type Issue = "gaming" | "screens" | "sleep" | "food" | "routine";

const AGE_OPTIONS: { id: AgeBand; label: string; emoji: string }[] = [
  { id: "3-6", label: "3–6 yrs", emoji: "🧸" },
  { id: "7-10", label: "7–10 yrs", emoji: "🎒" },
  { id: "11-13", label: "11–13 yrs", emoji: "🎮" },
  { id: "14-17", label: "14–17 yrs", emoji: "📱" },
];

const ISSUE_OPTIONS: { id: Issue; label: string; emoji: string }[] = [
  { id: "gaming", label: "Too much gaming", emoji: "🎮" },
  { id: "screens", label: "Screen addiction", emoji: "📱" },
  { id: "sleep", label: "Sleep disrupted", emoji: "🌙" },
  { id: "food", label: "Poor eating", emoji: "🍎" },
  { id: "routine", label: "No routine", emoji: "⏰" },
];

type Action = { n: number; t: string; w: string };

const ROUTINES: Record<Issue, Record<AgeBand, { headline: string; band: string; score: number; actions: Action[] }>> = {
  gaming: {
    "3-6": {
      band: "Green band",
      score: 78,
      headline: "Build healthy play boundaries before habits set in.",
      actions: [
        { n: 1, t: "Cap tablet/console to 20 min/day", w: "Tonight" },
        { n: 2, t: "Add 1 outdoor play block after school", w: "Tomorrow" },
        { n: 3, t: "Try the 'Tiny Habits' playcard deck", w: "This week" },
      ],
    },
    "7-10": {
      band: "Amber band",
      score: 64,
      headline: "Replace screen pull with structured fun alternatives.",
      actions: [
        { n: 1, t: "Set a 45-min daily gaming window", w: "Tonight" },
        { n: 2, t: "Stack a sport or hobby right after", w: "Tomorrow" },
        { n: 3, t: "Run the 7-day Reset guide together", w: "Monday" },
      ],
    },
    "11-13": {
      band: "Amber band",
      score: 55,
      headline: "Co-create rules — buy-in beats bans at this age.",
      actions: [
        { n: 1, t: "Agree on a weekday 60-min cap", w: "Tonight" },
        { n: 2, t: "Add a 'save-point' exit rule", w: "Tomorrow" },
        { n: 3, t: "Weekly Sunday game-time review", w: "This week" },
      ],
    },
    "14-17": {
      band: "Red band",
      score: 42,
      headline: "Late-night gaming is starting to bite sleep & focus.",
      actions: [
        { n: 1, t: "Move charger out of bedroom tonight", w: "Tonight" },
        { n: 2, t: "Negotiate a phone-free study block", w: "Tomorrow" },
        { n: 3, t: "Start the Teen Reset 14-day guide", w: "Monday" },
      ],
    },
  },
  screens: {
    "3-6": {
      band: "Amber band",
      score: 60,
      headline: "Protect early brain wiring — swap passive scroll for play.",
      actions: [
        { n: 1, t: "No screens during meals — start tonight", w: "Tonight" },
        { n: 2, t: "Replace 1 video session with story time", w: "Tomorrow" },
        { n: 3, t: "Use 'Calm Corner' wallpaper pack", w: "This week" },
      ],
    },
    "7-10": {
      band: "Amber band",
      score: 58,
      headline: "Screens are creeping into homework and downtime.",
      actions: [
        { n: 1, t: "Create a charging dock outside bedrooms", w: "Tonight" },
        { n: 2, t: "Add a 'screens off by 7pm' rule", w: "Tomorrow" },
        { n: 3, t: "Run Screen Detox playcards", w: "This week" },
      ],
    },
    "11-13": {
      band: "Red band",
      score: 48,
      headline: "Multi-screen scrolling is fragmenting attention.",
      actions: [
        { n: 1, t: "Set one shared 'phone basket' at dinner", w: "Tonight" },
        { n: 2, t: "Block social apps after 9pm", w: "Tomorrow" },
        { n: 3, t: "Try the 7-day Attention Reset", w: "Monday" },
      ],
    },
    "14-17": {
      band: "Red band",
      score: 38,
      headline: "Doomscroll loops are eating sleep and mood.",
      actions: [
        { n: 1, t: "Greyscale phone after 9pm", w: "Tonight" },
        { n: 2, t: "Add a 30-min phone-free wind-down", w: "Tomorrow" },
        { n: 3, t: "Run the Teen Digital Reset guide", w: "Monday" },
      ],
    },
  },
  sleep: {
    "3-6": {
      band: "Amber band",
      score: 62,
      headline: "Tiny tweaks here pay off for years.",
      actions: [
        { n: 1, t: "Hard 'lights low' from 7pm", w: "Tonight" },
        { n: 2, t: "Same bedtime story 3 nights in a row", w: "Tomorrow" },
        { n: 3, t: "Print the toddler sleep ritual card", w: "This week" },
      ],
    },
    "7-10": {
      band: "Amber band",
      score: 60,
      headline: "Late screens are pushing bedtime by 45+ minutes.",
      actions: [
        { n: 1, t: "All devices to kitchen by 8pm", w: "Tonight" },
        { n: 2, t: "Add a 15-min reading wind-down", w: "Tomorrow" },
        { n: 3, t: "Track sleep with the weekly chart", w: "This week" },
      ],
    },
    "11-13": {
      band: "Red band",
      score: 45,
      headline: "Sleep debt is showing up as mood and focus issues.",
      actions: [
        { n: 1, t: "No phones in bedroom — start tonight", w: "Tonight" },
        { n: 2, t: "Set a fixed 9:30pm device cutoff", w: "Tomorrow" },
        { n: 3, t: "Run the 7-day Sleep Reset guide", w: "Monday" },
      ],
    },
    "14-17": {
      band: "Red band",
      score: 40,
      headline: "Late-night scrolling is rewiring the body clock.",
      actions: [
        { n: 1, t: "Charger relocated outside bedroom", w: "Tonight" },
        { n: 2, t: "Agree on a phone-curfew negotiation", w: "Tomorrow" },
        { n: 3, t: "Start Teen Sleep Recovery guide", w: "Monday" },
      ],
    },
  },
  food: {
    "3-6": {
      band: "Green band",
      score: 72,
      headline: "Lock in healthy eating before screens take over meals.",
      actions: [
        { n: 1, t: "No screens during meals — non-negotiable", w: "Tonight" },
        { n: 2, t: "Add 1 colourful veg per plate", w: "Tomorrow" },
        { n: 3, t: "Use the rainbow plate printable", w: "This week" },
      ],
    },
    "7-10": {
      band: "Amber band",
      score: 60,
      headline: "Snacking + screens is the silent calorie spike.",
      actions: [
        { n: 1, t: "Move snack jar away from TV/console", w: "Tonight" },
        { n: 2, t: "Plan 3 fixed meal times", w: "Tomorrow" },
        { n: 3, t: "Try the Healthy Snack swap deck", w: "This week" },
      ],
    },
    "11-13": {
      band: "Amber band",
      score: 55,
      headline: "Skipped breakfasts and fast-food drift are starting.",
      actions: [
        { n: 1, t: "Lock in a 10-min protein breakfast", w: "Tonight" },
        { n: 2, t: "Co-cook one meal a week", w: "Tomorrow" },
        { n: 3, t: "Run the 7-day Eat-Well guide", w: "Monday" },
      ],
    },
    "14-17": {
      band: "Red band",
      score: 48,
      headline: "Energy drinks + late snacks are masking sleep loss.",
      actions: [
        { n: 1, t: "Cut caffeine after 4pm tonight", w: "Tonight" },
        { n: 2, t: "Plan 3 home dinners this week", w: "Tomorrow" },
        { n: 3, t: "Start the Teen Fuel Reset guide", w: "Monday" },
      ],
    },
  },
  routine: {
    "3-6": {
      band: "Amber band",
      score: 58,
      headline: "Predictable rhythm = calmer toddler, calmer home.",
      actions: [
        { n: 1, t: "Print and post a visual day chart", w: "Tonight" },
        { n: 2, t: "Anchor wake + meals + bath times", w: "Tomorrow" },
        { n: 3, t: "Run the Tiny Routines playcards", w: "This week" },
      ],
    },
    "7-10": {
      band: "Amber band",
      score: 55,
      headline: "Homework drift and late bedtimes need scaffolding.",
      actions: [
        { n: 1, t: "Set a fixed 'homework hour' tonight", w: "Tonight" },
        { n: 2, t: "Add a Sunday weekly planning slot", w: "Tomorrow" },
        { n: 3, t: "Use the kid-week planner printable", w: "This week" },
      ],
    },
    "11-13": {
      band: "Amber band",
      score: 52,
      headline: "Screens are filling every gap — give the day shape.",
      actions: [
        { n: 1, t: "Co-design a weekday time-block chart", w: "Tonight" },
        { n: 2, t: "Add 30 min outdoor + 30 min reading", w: "Tomorrow" },
        { n: 3, t: "Run the 7-day Rhythm Reset guide", w: "Monday" },
      ],
    },
    "14-17": {
      band: "Red band",
      score: 44,
      headline: "Inverted sleep + scattered days need a hard reset.",
      actions: [
        { n: 1, t: "Agree on fixed wake + sleep times", w: "Tonight" },
        { n: 2, t: "Block-plan study, sport and downtime", w: "Tomorrow" },
        { n: 3, t: "Start the Teen Reset 14-day guide", w: "Monday" },
      ],
    },
  },
};

const BAND_TONE: Record<string, string> = {
  "Green band": "bg-mint text-mint-foreground",
  "Amber band": "bg-sun text-sun-foreground",
  "Red band": "bg-berry/15 text-berry",
};

export function RoutineBuilderDemo() {
  const [age, setAge] = useState<AgeBand>("11-13");
  const [issue, setIssue] = useState<Issue>("gaming");

  const result = useMemo(() => ROUTINES[issue][age], [age, issue]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky/30 via-background to-primary-soft/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm backdrop-blur">
            <Sparkles className="size-3.5" /> Try the demo
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
            Build a routine for <span className="text-brand-gradient">your child</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pick an age band and the issue you're seeing. We'll surface a sample routine you could
            start tonight — the same shape your full plan would take.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          {/* CONTROLS */}
          <div className="space-y-6">
            <fieldset>
              <legend className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                1. Child's age
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {AGE_OPTIONS.map((opt) => {
                  const active = opt.id === age;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAge(opt.id)}
                      aria-pressed={active}
                      className={`group flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center transition-all ${
                        active
                          ? "border-primary bg-primary-soft shadow-pop"
                          : "border-border/60 bg-card hover:-translate-y-0.5 hover:border-primary/40"
                      }`}
                    >
                      <span className="text-2xl">{opt.emoji}</span>
                      <span
                        className={`text-sm font-bold ${
                          active ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                2. The main issue
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {ISSUE_OPTIONS.map((opt) => {
                  const active = opt.id === issue;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setIssue(opt.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-all ${
                        active
                          ? "border-primary bg-primary text-primary-foreground shadow-pop"
                          : "border-border/60 bg-card text-foreground hover:-translate-y-0.5 hover:border-primary/40"
                      }`}
                    >
                      <span>{opt.emoji}</span> {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="rounded-2xl border-2 border-dashed border-border/60 bg-card/60 p-4 text-xs leading-relaxed text-muted-foreground">
              ✨ This is a <strong className="text-foreground">sample preview</strong>. Run the full
              AI Risk Scan for a personalised plan based on hours, platforms and symptoms.
            </div>

            <Button asChild size="lg" className="w-full gap-2 rounded-full font-semibold sm:w-auto">
              <Link to="/risk-scan">
                Start free AI scan <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          {/* OUTPUT — same shape as the sample box */}
          <div
            key={`${age}-${issue}`}
            className="relative animate-in fade-in slide-in-from-bottom-2 duration-300 rounded-3xl border-2 border-border/60 bg-card p-6 shadow-pop sm:p-7"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                  BAND_TONE[result.band] ?? "bg-sun text-sun-foreground"
                }`}
              >
                Sample · {result.band}
              </span>
              <div className="text-right">
                <div className="font-display text-5xl font-bold text-foreground">{result.score}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  / 100
                </div>
              </div>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold text-foreground sm:text-2xl">
              {result.headline}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              For {AGE_OPTIONS.find((a) => a.id === age)?.label} · {ISSUE_OPTIONS.find((i) => i.id === issue)?.label}
            </p>

            <ol className="mt-5 space-y-2.5">
              {result.actions.map((a) => (
                <li key={a.n} className="flex items-start gap-3 rounded-2xl bg-background p-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                    {a.n}
                  </span>
                  <div className="flex-1 text-sm font-semibold text-foreground">{a.t}</div>
                  <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold text-mint-foreground">
                    {a.w}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoutineBuilderDemo;
