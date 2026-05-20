import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Kit, KitSection } from "@/data/kits";

export function KitLayout({ kit }: { kit: Kit }) {
  const [activeId, setActiveId] = useState<KitSection["id"]>(kit.sections[0]?.id ?? "core");
  const active = kit.sections.find((s) => s.id === activeId) ?? kit.sections[0];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${kit.accent}`}>
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <Link
            to="/kits"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-primary"
          >
            <ArrowLeft className="size-4" /> All kits
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <span className="text-6xl drop-shadow-sm">{kit.emoji}</span>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary backdrop-blur">
                Parent Kit
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                {kit.title}
              </h1>
              <p className="mt-3 text-lg text-foreground/80">{kit.problem}</p>
              <p className="mt-2 text-base font-semibold text-primary">{kit.promise}</p>
            </div>
          </div>
          <div className="mt-8">
            <Button asChild size="lg" className="gap-2 rounded-full font-semibold shadow-pop">
              <Link to={kit.tonightStep.to}>
                {kit.tonightStep.label} <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section tabs + content */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={`${kit.title} sections`}>
            {kit.sections.map((s) => {
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(s.id)}
                  className={[
                    "shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold transition-all",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-pop"
                      : "border-border/60 bg-card text-foreground hover:border-primary/40",
                  ].join(" ")}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <p className="text-base text-foreground/75">{active.blurb}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {active.items.map((it) => (
                <li key={it.to + it.label}>
                  <Link
                    to={it.to}
                    className="group flex h-full items-start gap-4 rounded-2xl border-2 border-border/60 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-pop"
                  >
                    {it.emoji && (
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-2xl">
                        {it.emoji}
                      </span>
                    )}
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary">
                        {it.label}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
                    </div>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sticky upgrade footer */}
      <section className="border-t-2 border-border/60 bg-card">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-display text-lg font-bold text-foreground">
              Need a coach in your corner?
            </p>
            <p className="text-sm text-muted-foreground">
              Real humans on WhatsApp — matched to your child's age and your concern.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="outline" className="rounded-full font-semibold">
              <Link to="/crisis-pack">Crisis Pack</Link>
            </Button>
            <Button asChild className="rounded-full font-semibold">
              <Link to="/plans">See plans</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
