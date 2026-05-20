import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Feature = {
  id: string;
  tab: string;
  emoji: string;
  title: string;
  blurb: string;
  bullets: string[];
  to: string;
  cta: string;
  accent: string; // tailwind gradient
};

const FEATURES: Feature[] = [
  {
    id: "scan",
    tab: "Risk Scan",
    emoji: "🤖",
    title: "Personalised plan in 60 seconds",
    blurb:
      "Tell our AI a little about your child. Get a 0–100 risk score, top concerns and 3 actions you can start tonight.",
    bullets: [
      "Tailored to age, screen-time, platforms",
      "Traffic-light band — Green / Amber / Red",
      "No signup, no data stored",
    ],
    to: "/risk-scan",
    cta: "Take the scan",
    accent: "from-primary/30 via-mint/30 to-sky/30",
  },
  {
    id: "gatekeeper",
    tab: "Gatekeeper",
    emoji: "🛡️",
    title: "Is this show / game / app OK?",
    blurb:
      "Search 30+ titles Indian and global teens use right now. Risk bars, parent script, healthier alternatives.",
    bullets: [
      "Violence · Sexual · Language · Addiction scores",
      "Age guidance often stricter than the platform's",
      "Request a rating in one tap",
    ],
    to: "/gatekeeper",
    cta: "Open Gatekeeper",
    accent: "from-berry/25 via-sun/20 to-card",
  },
  {
    id: "trends",
    tab: "Trend Radar",
    emoji: "📡",
    title: "Early warning, every Tuesday",
    blurb:
      "1 new viral threat + 1 resurfacing one. We tag old dangers (Blue Whale, Momo) when they come back with new names.",
    bullets: [
      "Monthly PDF report by age band 6–9 / 10–13 / 14–17",
      "Parent script for each alert",
      "India-aware: school-WhatsApp early signals",
    ],
    to: "/trends/radar",
    cta: "See the radar",
    accent: "from-sky/30 via-primary-soft to-card",
  },
  {
    id: "good-news",
    tab: "Good News",
    emoji: "✨",
    title: "Friday wins, not just warnings",
    blurb:
      "Always-negative news makes parents anxious. Each Friday we send hopeful stories + research that actually helps.",
    bullets: [
      "Real wins from the HLTYBeings community",
      "1 piece of research summarised in 60 seconds",
      "1 small celebration prompt for the weekend",
    ],
    to: "/good-news",
    cta: "Read this Friday's drop",
    accent: "from-mint/40 via-sun/30 to-card",
  },
  {
    id: "culture",
    tab: "Culture Decoder",
    emoji: "🎭",
    title: "Speak your kid's language",
    blurb:
      "Slang, creators, games and music — what your child is talking about, decoded so you don't get the eye-roll.",
    bullets: [
      "5 new slang terms / week with risk flag",
      "Creator Watch + Game of the Month",
      "Meme translator — 3 viral formats decoded",
    ],
    to: "/culture",
    cta: "Decode the culture",
    accent: "from-berry/20 via-primary-soft to-card",
  },
  {
    id: "crisis",
    tab: "Crisis Pack",
    emoji: "🆘",
    title: "Something's gone wrong. We can help — fast.",
    blurb:
      "A 7-day intensive: a coach in 15 minutes, daily check-ins, and a written family plan you can actually follow.",
    bullets: [
      "₹2,999 one-time — no long subscription",
      "Coach matches your child's age + your concern",
      "Designed for incidents: phone caught, sextortion, school escalation",
    ],
    to: "/crisis-pack",
    cta: "See the pack",
    accent: "from-risk-5/15 via-card to-card",
  },
];

export function FeatureShowcaseTabs() {
  const [activeId, setActiveId] = useState(FEATURES[0].id);
  const active = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            Everything you get
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
            One system. <span className="text-brand-gradient">Six things parents actually use.</span>
          </h2>
        </div>

        {/* Tab strip */}
        <div
          className="mt-10 flex gap-2 overflow-x-auto pb-2 sm:justify-center"
          role="tablist"
          aria-label="Feature showcase"
        >
          {FEATURES.map((f) => {
            const isActive = f.id === activeId;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(f.id)}
                className={[
                  "shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold transition-all",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-pop"
                    : "border-border/60 bg-card text-foreground hover:border-primary/40",
                ].join(" ")}
              >
                <span className="mr-1.5">{f.emoji}</span>
                {f.tab}
              </button>
            );
          })}
        </div>

        {/* Frame */}
        <div
          className={`mt-8 grid gap-8 rounded-[2rem] border-2 border-border/60 bg-gradient-to-br ${active.accent} p-6 shadow-pop transition-colors sm:p-10 lg:grid-cols-[1.1fr_1fr]`}
        >
          <div>
            <span className="text-5xl drop-shadow-sm">{active.emoji}</span>
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
              {active.blurb}
            </p>
            <ul className="mt-5 space-y-2">
              {active.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 text-sm text-foreground/85"
                >
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              className="mt-6 gap-2 rounded-full font-semibold"
            >
              <Link to={active.to}>
                {active.cta} <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          {/* Visual placeholder card — keeps a stable frame regardless of tab */}
          <div className="relative hidden rounded-2xl border-2 border-border/60 bg-card/90 p-6 shadow-sm backdrop-blur lg:block">
            <div className="space-y-3">
              <div className="h-4 w-3/5 rounded-full bg-foreground/10" />
              <div className="h-3 w-4/5 rounded-full bg-foreground/10" />
              <div className="h-3 w-2/3 rounded-full bg-foreground/10" />
            </div>
            <div className="mt-6 grid gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-background p-3"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-primary/15 text-lg">
                    {active.emoji}
                  </span>
                  <div className="flex-1">
                    <div className="h-3 w-3/4 rounded-full bg-foreground/15" />
                    <div className="mt-2 h-2 w-1/2 rounded-full bg-foreground/10" />
                  </div>
                  <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold text-mint-foreground">
                    Live
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
