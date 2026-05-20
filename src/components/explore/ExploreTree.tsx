import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { SiteMapCategory } from "@/data/site-map";

const ACCENTS: Record<string, string> = {
  start: "from-amber-400 to-pink-400",
  tools: "from-sky-400 to-indigo-500",
  awareness: "from-rose-400 to-red-500",
  hubs: "from-emerald-400 to-teal-500",
  plans: "from-violet-400 to-fuchsia-500",
  about: "from-orange-400 to-amber-500",
};

/**
 * Masonry-style flowchart: each category is a self-contained card so 7+ child
 * lists never overlap and columns stay readable.
 */
export function ExploreTree({ categories }: { categories: SiteMapCategory[] }) {
  return (
    <div className="rounded-3xl border-2 border-border/60 bg-background/60 p-4 backdrop-blur-sm sm:p-6">
      {/* Root */}
      <div className="flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary bg-primary px-5 py-3 text-primary-foreground shadow-pop">
          <span className="text-xl">🧭</span>
          <span className="font-display text-sm font-bold">HLTYBeings · Explore</span>
        </div>
        <div className="my-4 h-6 w-0.5 bg-border" />
        <p className="mb-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {categories.length} branches
        </p>
      </div>

      {/* Masonry: avoids cramped equal-height grid cells */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {categories.map((cat) => {
          const accent = ACCENTS[cat.id] ?? "from-primary to-primary";
          return (
            <article
              key={cat.id}
              className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border-2 border-border/70 bg-background shadow-sm transition hover:border-primary/40 hover:shadow-pop"
            >
              {/* Accent bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />

              {/* Header */}
              <header className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
                <span className="text-2xl leading-none">{cat.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-sm font-bold text-foreground">
                    {cat.label.split(" — ")[0]}
                  </h3>
                  <p className="text-[11px] text-muted-foreground">{cat.tagline}</p>
                </div>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                  {cat.items.length}
                </span>
              </header>

              {/* Children */}
              <ul className="space-y-1 p-3">
                {cat.items.map((it) => (
                  <li key={it.to}>
                    <Link
                      to={it.to}
                      className="group flex items-start gap-2.5 rounded-xl border border-transparent px-2.5 py-2 transition hover:border-primary/30 hover:bg-primary-soft"
                    >
                      <span className="mt-0.5 text-base leading-none shrink-0">{it.emoji}</span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-xs font-bold text-foreground">
                          {it.label}
                        </span>
                        <span className="block text-[11px] leading-snug text-muted-foreground">
                          {it.desc}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 size-3 shrink-0 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
