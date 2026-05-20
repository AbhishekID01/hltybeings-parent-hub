import { CalendarDays, MessageCircle, Sparkles, ClipboardCheck, Trophy } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

type Milestone = {
  range: string;
  title: string;
  outcome: string;
  steps: string[];
  tone: "primary" | "mint" | "berry" | "sun";
  icon: typeof CalendarDays;
};

const ROADMAP: Milestone[] = [
  {
    range: "Day 1–3",
    title: "Reset the room",
    outcome: "Sleep returns. Fights at bedtime drop.",
    steps: [
      "Charger moves out of the bedroom (tonight)",
      "Agree a 'save-point' exit rule for games",
      "Coach sends your first WhatsApp script",
    ],
    tone: "primary",
    icon: Sparkles,
  },
  {
    range: "Week 1",
    title: "Build the daily rhythm",
    outcome: "Predictable evenings. Less negotiation.",
    steps: [
      "Age-aware routine (school + study + screen + sleep)",
      "Replace 1 screen block with movement",
      "First 15-min coach call — calibrate the plan",
    ],
    tone: "mint",
    icon: CalendarDays,
  },
  {
    range: "Week 2–3",
    title: "Have the real conversations",
    outcome: "Your child opens up. Trust rebuilds.",
    steps: [
      "Platform-specific talk scripts (Insta / BGMI / Snap)",
      "Family Tech Agreement signed by everyone",
      "WhatsApp Q&A as situations come up",
    ],
    tone: "berry",
    icon: MessageCircle,
  },
  {
    range: "Day 30",
    title: "Lock it in",
    outcome: "A routine that survives weekends & holidays.",
    steps: [
      "Routine review with your coach",
      "Trend Radar set up for your child's age band",
      "Quarterly check-in scheduled",
    ],
    tone: "sun",
    icon: Trophy,
  },
];

const TONE_CARD: Record<Milestone["tone"], string> = {
  primary: "bg-primary-soft border-primary/25",
  mint: "bg-mint/30 border-mint/40",
  berry: "bg-berry/10 border-berry/30",
  sun: "bg-sun/30 border-sun-foreground/25",
};

const TONE_PILL: Record<Milestone["tone"], string> = {
  primary: "bg-primary text-primary-foreground",
  mint: "bg-mint-foreground text-mint",
  berry: "bg-berry text-berry-foreground",
  sun: "bg-sun-foreground text-sun",
};

export function RoadmapSection({
  bgClassName = "bg-background",
}: {
  bgClassName?: string;
}) {
  return (
    <section className={bgClassName}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow="Your 30-day roadmap"
          eyebrowTone="primary"
          title={
            <>
              What "<span className="text-brand-gradient">personalised</span>" actually looks like
            </>
          }
          description="Every paid plan follows this 30-day arc — adjusted for your child's age, platforms and risk band. No fluff, no endless content library to wade through."
        />

        {/* Connector line on desktop */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-0.5 bg-gradient-to-r from-primary/30 via-mint-foreground/30 to-sun-foreground/30 md:block"
          />
          <ol className="grid gap-6 md:grid-cols-4">
            {ROADMAP.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.range} delay={i * 80}>
                  <li
                    className={`relative flex h-full flex-col gap-4 rounded-3xl border-2 p-5 shadow-pop ${TONE_CARD[m.tone]}`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`relative inline-flex size-12 shrink-0 items-center justify-center rounded-full ring-4 ring-background ${TONE_PILL[m.tone]}`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="rounded-full bg-card/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground/80">
                        {m.range}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-foreground">
                        {m.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-foreground/70">
                        ✓ {m.outcome}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2 text-sm text-foreground/85">
                      {m.steps.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <ClipboardCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Roadmap is recalibrated after your AI Risk Scan + first coach call. You're never on a generic track.
        </p>
      </div>
    </section>
  );
}
