import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldAlert, Stethoscope, Users, Smartphone, MessageSquareWarning, ScanSearch, ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { RiskBadge } from "@/components/awareness/RiskBadge";
import {
  challenges,
  dangers,
  platforms,
  symptoms,
  talks,
  ageRiskMap,
  TOP_RISK_CHALLENGES,
} from "@/data/awareness";

export const Route = createFileRoute("/awareness/")({
  head: () => ({
    meta: [
      { title: "Awareness Hub — viral challenges, dangers & talk scripts | HLTYBeings" },
      {
        name: "description",
        content:
          "Browse 20 viral challenges, 11 digital dangers, age-risk maps, symptom lookup, platform guides and parent conversation scripts.",
      },
      { property: "og:title", content: "Awareness Hub — HLTYBeings" },
      {
        property: "og:description",
        content: "Parent-friendly knowledge base of dangerous challenges, online dangers, symptoms and talk scripts.",
      },
    ],
  }),
  component: HubPage,
});

function HubPage() {
  const cards = [
    {
      to: "/awareness/challenges" as const,
      icon: ShieldAlert,
      title: "Challenges",
      desc: "Viral challenges from Blackout to Galaxy Gas — risk, signs, action.",
      count: challenges.length,
      tone: "from-risk-5/15 to-card",
    },
    {
      to: "/awareness/dangers" as const,
      icon: MessageSquareWarning,
      title: "Digital Dangers",
      desc: "Sextortion, grooming, scams, doomscrolling — what to do.",
      count: dangers.length,
      tone: "from-berry/15 to-card",
    },
    {
      to: "/awareness/symptoms" as const,
      icon: Stethoscope,
      title: "Symptom Lookup",
      desc: "You noticed something. Find what it could be — fast.",
      count: symptoms.length,
      tone: "from-risk-3/25 to-card",
    },
    {
      to: "/awareness/age-map" as const,
      icon: ScanSearch,
      title: "Age Risk Map",
      desc: "What peaks at which age, from 3 to 20.",
      count: ageRiskMap.reduce((n, g) => n + g.items.length, 0),
      tone: "from-mint/50 to-card",
    },
    {
      to: "/awareness/platforms" as const,
      icon: Smartphone,
      title: "Platform Map",
      desc: "Where Gen Alpha lives — and what each app means.",
      count: platforms.length,
      tone: "from-sky/50 to-card",
    },
    {
      to: "/awareness/talks" as const,
      icon: Users,
      title: "Talk Scripts",
      desc: "Opening lines + key points for tough conversations.",
      count: talks.length,
      tone: "from-sun/60 to-card",
    },
  ];

  return (
    <div>
      <section className="bg-hero-gradient">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-card/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              <Sparkles className="size-3.5" /> Awareness Hub
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              The full <span className="text-brand-gradient">danger map</span> for modern parents.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Six tools, one mission: turn fear into a clear next step.
            </p>
          </Reveal>
        </div>
      </section>

      {TOP_RISK_CHALLENGES.length > 0 && (
        <section className="border-b border-border/40 bg-risk-5/5">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-risk-5">
              🚨 Highest-risk active challenges
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {TOP_RISK_CHALLENGES.map((c) => (
                <Link
                  key={c.id}
                  to="/awareness/challenges"
                  className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-risk-5/30 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-risk-5/60 hover:shadow-pop"
                >
                  <div>
                    <p className="font-bold text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.category}</p>
                  </div>
                  <RiskBadge risk={c.risk} size="sm" showLabel={false} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Pick a tool"
            eyebrowTone="primary"
            title={<>Six ways to <span className="text-brand-gradient">stay ahead</span></>}
            description="Searchable, filterable, parent-friendly. No fear-mongering — just facts and next steps."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => (
              <Reveal key={card.to} delay={i * 50}>
                <Link
                  to={card.to}
                  className={`group flex h-full flex-col rounded-3xl border-2 border-border/60 bg-gradient-to-br ${card.tone} p-6 shadow-pop transition-all hover:-translate-y-1 hover:border-primary/40`}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-sm transition-transform group-hover:rotate-[-6deg] group-hover:scale-110">
                      <card.icon className="size-6" strokeWidth={2.2} />
                    </span>
                    <span className="rounded-full bg-card px-2.5 py-1 text-[11px] font-bold text-muted-foreground shadow-sm">
                      {card.count} entries
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-foreground">{card.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/75">{card.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    Open <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
