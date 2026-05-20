import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StoryCard } from "@/components/stories/StoryCard";
import {
  CATEGORY_EMOJI,
  CATEGORY_LABEL,
  POSITIVE_STORIES,
  type StoryCategory,
} from "@/data/positive-stories";

export const Route = createFileRoute("/stories/")({
  head: () => ({
    meta: [
      { title: "Stories of Hope — real Indian families turning it around | HLTYBeings" },
      {
        name: "description",
        content:
          "Real Gen Alpha kids and parents who reset gaming, sleep and screens. India-rooted, no fear, no shame — just wins you can borrow.",
      },
      { property: "og:title", content: "Stories of Hope — real wins from real families" },
      {
        property: "og:description",
        content:
          "A daily dose of motivation: parents and kids who turned the screen battle around, in 21, 30 or 90 days.",
      },
    ],
  }),
  component: StoriesIndexPage,
});

const FILTERS: { id: StoryCategory | "all"; label: string; emoji: string }[] = [
  { id: "all", label: "All wins", emoji: "✨" },
  { id: "kid-win", label: CATEGORY_LABEL["kid-win"], emoji: CATEGORY_EMOJI["kid-win"] },
  { id: "parent-win", label: CATEGORY_LABEL["parent-win"], emoji: CATEGORY_EMOJI["parent-win"] },
  { id: "family-reset", label: CATEGORY_LABEL["family-reset"], emoji: CATEGORY_EMOJI["family-reset"] },
  { id: "school-win", label: CATEGORY_LABEL["school-win"], emoji: CATEGORY_EMOJI["school-win"] },
];

function StoriesIndexPage() {
  const [filter, setFilter] = useState<StoryCategory | "all">("all");

  const stories = useMemo(
    () =>
      filter === "all"
        ? POSITIVE_STORIES
        : POSITIVE_STORIES.filter((s) => s.category === filter),
    [filter],
  );

  return (
    <div className="bg-background">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-soft via-background to-mint/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary backdrop-blur">
              <Sparkles className="size-3.5" /> Stories of Hope
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Real wins from{" "}
              <span className="text-brand-gradient">real families.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              The danger feed is heavy. This is the antidote. Parents and kids across India who
              reset gaming, rebuilt sleep and got their evenings back — in 9, 21 or 90 days.
              Borrow what works.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/60 bg-card text-foreground/70 hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <span aria-hidden>{f.emoji}</span>
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60}>
                <StoryCard story={s} />
              </Reveal>
            ))}
          </div>

          {stories.length === 0 ? (
            <p className="mt-10 text-center text-sm text-muted-foreground">
              No stories in this category yet — check back soon.
            </p>
          ) : null}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mesh-soft">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <SectionHeading
            eyebrow="Got a story?"
            eyebrowTone="mint"
            title={
              <>
                Your win could help{" "}
                <span className="text-brand-gradient">another tired parent</span>.
              </>
            }
            description="Reply to any of our WhatsApp messages with your story. We'll change names, never share photos without permission."
          />
        </div>
      </section>
    </div>
  );
}
