import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { KITS } from "@/data/kits";

export function KitsStrip() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            Parent Kits
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
            Pick the kit for <span className="text-brand-gradient">tonight's problem</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Skip the 60-page library. Each kit bundles the script, science, replacement and upgrade — for one specific thing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KITS.map((kit) => (
            <Link
              key={kit.id}
              to="/kits/$kitId"
              params={{ kitId: kit.slug }}
              className={`group block h-full rounded-3xl border-2 border-border/60 bg-gradient-to-br ${kit.accent} p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop`}
            >
              <span className="text-4xl drop-shadow-sm">{kit.emoji}</span>
              <h3 className="mt-3 font-display text-xl font-bold leading-tight text-foreground">
                {kit.title}
              </h3>
              <p className="mt-2 text-sm text-foreground/75 line-clamp-2">{kit.problem}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/kits"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            See all kits <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
