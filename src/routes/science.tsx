import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { scienceCards } from "@/data/hubs/science";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/science")({
  head: () => ({
    meta: [
      { title: "Science Library — HLTYBeings" },
      {
        name: "description",
        content: "Plain-English, research-backed explainers on dopamine, sleep, nutrition, movement, mental health and brain development.",
      },
      { property: "og:title", content: "Science Library — HLTYBeings" },
      {
        property: "og:description",
        content: "What the research actually says about screens, kids and the brain.",
      },
    ],
  }),
  component: SciencePage,
});

const TOPICS = ["All", "Dopamine", "Sleep", "Nutrition", "Movement", "Mental Health", "Brain Development"] as const;

function SciencePage() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const cards = useMemo(
    () => (topic === "All" ? scienceCards : scienceCards.filter((c) => c.topic === topic)),
    [topic],
  );

  return (
    <div className="bg-background">
      <section className="border-b border-border/50 bg-berry/10 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Science Library"
            eyebrowTone="berry"
            title={<>What the research <span className="text-primary">actually says</span></>}
            description="Six core explainers — written so you can share them at the dinner table tonight."
          />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={[
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  topic === t
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/50 text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                ].join(" ")}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {cards.map((c) => (
              <article key={c.id} className="rounded-3xl border-2 border-border/60 bg-card p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-berry/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-berry">
                    {c.topic}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground">{c.title}</h3>
                <p className="mt-1 text-base font-semibold text-primary">{c.oneLine}</p>
                <p className="mt-4 text-sm text-muted-foreground">{c.explainer}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-muted/40 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Evidence</p>
                    <p className="mt-1 text-sm text-foreground">{c.evidence}</p>
                  </div>
                  <div className="rounded-2xl bg-mint/30 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-mint-foreground">Parent takeaway</p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{c.parentTakeaway}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Source:{" "}
                  {c.sourceUrl ? (
                    <a className="underline hover:text-foreground" href={c.sourceUrl} target="_blank" rel="noreferrer">
                      {c.source}
                    </a>
                  ) : (
                    c.source
                  )}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
