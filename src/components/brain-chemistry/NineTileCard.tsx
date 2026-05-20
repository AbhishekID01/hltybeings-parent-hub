import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { ChemistryCard } from "@/data/brain-chemistry";

type Props = {
  card: ChemistryCard;
  className?: string;
};

export function NineTileCard({ card, className }: Props) {
  return (
    <article
      className={cn(
        "rounded-3xl border-2 border-border/60 bg-card shadow-sm overflow-hidden",
        className,
      )}
    >
      <header className={cn("px-5 py-4 sm:px-6 sm:py-5", card.accentClass)}>
        <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
          {card.tagline}
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">
          {card.chemical}
        </h3>
        <p className="mt-1.5 max-w-prose text-sm opacity-90">{card.blurb}</p>
      </header>

      <div className="grid grid-cols-3 gap-1.5 p-1.5 sm:gap-2 sm:p-2">
        {card.tiles.map((t) => {
          const inner = (
            <div
              className={cn(
                "flex h-full min-h-[96px] flex-col justify-between rounded-2xl p-3 text-left transition-transform sm:min-h-[120px] sm:p-4",
                card.tileBgClass,
                t.linkTo && "hover:-translate-y-0.5",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-6 items-center justify-center rounded-full text-[11px] font-bold",
                  card.numberClass,
                )}
              >
                {t.n}
              </span>
              <div className="mt-2">
                <p className="font-display text-base font-bold leading-tight text-foreground sm:text-lg">
                  {t.verb}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground sm:text-xs">
                  {t.phrase}
                </p>
              </div>
            </div>
          );
          return t.linkTo ? (
            <Link key={t.n} to={t.linkTo} className="block">
              {inner}
            </Link>
          ) : (
            <div key={t.n}>{inner}</div>
          );
        })}
      </div>

      <footer className="border-t border-border/50 px-5 py-3 text-[11px] text-muted-foreground sm:px-6">
        hltybeings.com · brain-strong kids
      </footer>
    </article>
  );
}
