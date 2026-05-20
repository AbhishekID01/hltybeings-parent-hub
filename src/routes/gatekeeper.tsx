import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Input } from "@/components/ui/input";
import { GatekeeperCard } from "@/components/gatekeeper/GatekeeperCard";
import { RequestRatingForm } from "@/components/gatekeeper/RequestRatingForm";
import { ALL_ENTRIES, searchEntries } from "@/data/gatekeeper";
import type { GatekeeperType } from "@/data/gatekeeper/types";
import { cn } from "@/lib/utils";

const TYPE_FILTERS: { id: "all" | GatekeeperType; label: string; emoji: string }[] = [
  { id: "all", label: "All", emoji: "✨" },
  { id: "show", label: "Shows", emoji: "🎬" },
  { id: "game", label: "Games", emoji: "🎮" },
  { id: "app", label: "Apps", emoji: "📱" },
];

export const Route = createFileRoute("/gatekeeper")({
  head: () => ({
    meta: [
      { title: "Gatekeeper Ratings — is this show / game / app OK? | HLTYBeings" },
      {
        name: "description",
        content:
          "Search any show, game, or app. Get a 30-second parent verdict with HLTYBeings age recommendation, 5 risk scores, talk script and better alternatives. Built for Indian + global families.",
      },
      { property: "og:title", content: "Gatekeeper — the parent's safe-list search" },
      {
        property: "og:description",
        content:
          "30 popular shows, games and apps rated. Indian + global context. Request a rating if it's missing.",
      },
    ],
  }),
  component: GatekeeperPage,
});

function GatekeeperPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"all" | GatekeeperType>("all");

  const results = useMemo(() => searchEntries(query, { type }), [query, type]);

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-card/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              <Sparkles className="size-3.5" /> Gatekeeper
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
              Is this show, game or app{" "}
              <span className="text-brand-gradient">OK for my child?</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              30-second answers. HLTYBeings age rating, 5 risk scores, why kids love it, what to say, and a healthier alternative. Indian + global context.
            </p>
          </Reveal>
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="rounded-3xl border-2 border-border/60 bg-background p-4 shadow-pop sm:p-6">
            <label htmlFor="gk-search" className="sr-only">Search shows, games or apps</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="gk-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Try "Free Fire", "Wednesday", "Snapchat"…'
                maxLength={120}
                className="h-12 pl-9 text-base"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {TYPE_FILTERS.map((f) => {
                const active = type === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setType(f.id)}
                    className={cn(
                      "rounded-full border-2 px-3 py-1 text-xs font-bold transition",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/60 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                    )}
                  >
                    {f.emoji} {f.label}
                  </button>
                );
              })}
              <span className="ml-auto self-center text-[11px] font-semibold text-muted-foreground">
                {results.length} of {ALL_ENTRIES.length} entries
              </span>
            </div>
          </div>

          {results.length === 0 ? (
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Nothing matches that yet. Use the form below to request a rating.
            </p>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((e) => (
                <GatekeeperCard key={`${e.type}-${e.slug}`} entry={e} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              eyebrowTone="primary"
              title={<>What you get on <span className="text-brand-gradient">every page</span></>}
              align="left"
            />
            <ul className="mt-6 space-y-3 text-sm">
              <li className="rounded-2xl border-2 border-border/60 bg-card p-4">
                <span className="font-bold text-foreground">HLTYBeings age rating.</span>{" "}
                Often stricter than the official rating — written for parents, not legal teams.
              </li>
              <li className="rounded-2xl border-2 border-border/60 bg-card p-4">
                <span className="font-bold text-foreground">5 risk scores.</span>{" "}
                Violence · Sexual content · Strong language · Drugs/alcohol · Addictive design.
              </li>
              <li className="rounded-2xl border-2 border-border/60 bg-card p-4">
                <span className="font-bold text-foreground">Why kids love it + what to say.</span>{" "}
                Don't just ban — understand the appeal and have the conversation.
              </li>
              <li className="rounded-2xl border-2 border-border/60 bg-card p-4">
                <span className="font-bold text-foreground">Better alternatives.</span>{" "}
                If we don't recommend it, we name two healthier options.
              </li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Free tier: 5 lookups / month. <Link to="/plans" className="font-semibold text-primary hover:underline">Family</Link> = unlimited + write reviews.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <RequestRatingForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
