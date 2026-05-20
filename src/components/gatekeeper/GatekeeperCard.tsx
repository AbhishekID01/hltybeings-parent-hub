import { Link } from "@tanstack/react-router";
import { TYPE_META, type GatekeeperEntry } from "@/data/gatekeeper/types";
import { cn } from "@/lib/utils";

export function GatekeeperCard({ entry }: { entry: GatekeeperEntry }) {
  const stricter = entry.hltyAge > entry.officialAge;
  const meta = TYPE_META[entry.type];
  return (
    <Link
      to="/gatekeeper/$type/$slug"
      params={{ type: entry.type, slug: entry.slug }}
      className="group flex h-full flex-col gap-3 rounded-2xl border-2 border-border/60 bg-card p-4 shadow-pop transition-all hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {meta.emoji} {meta.label}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold",
            entry.hltyAge >= 18
              ? "bg-destructive/15 text-destructive"
              : entry.hltyAge >= 15
                ? "bg-berry/20 text-berry-foreground"
                : "bg-mint/40 text-mint-foreground",
          )}
        >
          {entry.hltyAge}+ {stricter && <span className="opacity-60">(official {entry.officialAge}+)</span>}
        </span>
      </div>
      <p className="font-display text-base font-bold text-foreground">{entry.name}</p>
      <p className="text-xs text-muted-foreground">{entry.publisher}</p>
      <p className="line-clamp-3 flex-1 text-xs leading-snug text-foreground/80">{entry.verdict}</p>
    </Link>
  );
}
