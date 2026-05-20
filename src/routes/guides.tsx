import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { GUIDES } from "@/data/guides";
import { guideLink } from "@/lib/links";
import { RelatedResources } from "@/components/resources/RelatedResources";

export const Route = createFileRoute("/guides")({
  head: () => ({
    meta: [
      { title: "Guides — HLTYBeings illustrated playbooks for parents" },
      {
        name: "description",
        content:
          "Step-by-step playbooks: 7-day screen-time reset, bedtime phone swap, hidden-apps conversation guide, and more.",
      },
      { property: "og:title", content: "Guides — HLTYBeings playbooks" },
      {
        property: "og:description",
        content:
          "Long-form, day-by-day plans you can actually finish. Each guide ends with a tonight-only action.",
      },
    ],
  }),
  component: GuidesPage,
});

const TONE: Record<string, string> = {
  primary: "from-primary to-berry text-primary-foreground",
  mint: "from-mint-foreground to-mint text-card",
  sun: "from-sun-foreground to-sun text-card",
  berry: "from-berry to-primary text-primary-foreground",
};

function GuidesPage() {
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem("hlty.guideProgress");
      if (raw) setProgress(JSON.parse(raw));
    } catch { /* noop */ }
  }, []);

  function markComplete(id: string, total: number) {
    const next = { ...progress, [id]: total };
    setProgress(next);
    localStorage.setItem("hlty.guideProgress", JSON.stringify(next));
  }

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <SectionHeading
            eyebrow="Guides"
            eyebrowTone="mint"
            title={<>Playbooks you'll <span className="text-brand-gradient">actually finish.</span></>}
            description="Each guide is a tiny daily action — never a lecture. Tonight, this week, this month."
          />
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6 sm:py-20">
          {GUIDES.map((g) => {
            const total = g.steps.length;
            const done = progress[g.id] ?? 0;
            return (
              <Reveal key={g.id}>
                <article className="overflow-hidden rounded-[2rem] border-2 border-border/60 bg-background shadow-pop">
                  <header className={`relative bg-gradient-to-br ${TONE[g.tone]} p-8 sm:p-10`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground">
                          <BookOpen className="size-3.5" /> Guide
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                          {g.title}
                        </h2>
                        <p className="mt-3 max-w-xl text-base opacity-90">{g.subtitle}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold opacity-95">
                          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {g.minutes} min read</span>
                          <span className="inline-flex items-center gap-1"><Users className="size-3.5" /> {g.audience}</span>
                          <span className="inline-flex items-center gap-1">📚 {total} steps</span>
                        </div>
                      </div>
                      <span className="text-6xl drop-shadow-md sm:text-7xl">{g.emoji}</span>
                    </div>
                    {/* Progress bar */}
                    <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-card/40">
                      <div
                        className="h-full rounded-full bg-card transition-all"
                        style={{ width: `${(done / total) * 100}%` }}
                      />
                    </div>
                  </header>

                  <div className="space-y-6 p-8 sm:p-10">
                    <p className="text-base leading-relaxed text-muted-foreground">{g.intro}</p>

                    <ol className="space-y-5">
                      {g.steps.map((step, i) => (
                        <li
                          key={i}
                          className="rounded-2xl border-2 border-border/50 bg-card p-5 transition-all hover:border-primary/30 hover:shadow-pop"
                        >
                          <div className="flex items-start gap-4">
                            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary-soft font-display text-lg font-bold text-primary">
                              {step.day ?? i + 1}
                            </span>
                            <div className="flex-1">
                              <h3 className="font-display text-lg font-bold text-foreground">
                                {step.day ? `Day ${step.day} · ` : ""}{step.title}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                              <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-mint/40 px-3 py-1.5 text-xs font-bold text-mint-foreground">
                                ✨ Tonight: {step.tinyAction}
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <div className="flex flex-col gap-3 border-t-2 border-dashed border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <Button
                        variant={done >= total ? "default" : "outline"}
                        size="lg"
                        onClick={() => markComplete(g.id, total)}
                        className="gap-2 rounded-full border-2 font-semibold"
                      >
                        <CheckCircle2 className="size-4" />
                        {done >= total ? "Marked complete" : "Mark complete"}
                      </Button>
                      <a
                        href={guideLink(g.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
                      >
                        Continue on WhatsApp <ArrowRight className="size-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <div className="flex flex-col items-center gap-3 pt-6">
            <p className="text-sm text-muted-foreground">More guides coming weekly.</p>
            <Button asChild variant="outline" className="gap-2 rounded-full border-2 font-semibold">
              <Link to="/playcards">Explore Playcards <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
      <RelatedResources route="/guides" />
    </div>
  );
}
