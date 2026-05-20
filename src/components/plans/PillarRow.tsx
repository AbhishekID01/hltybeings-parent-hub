import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PILLARS } from "@/data/monthly-calendar";

/** 5-pillar promise strip shown at the top of /plans. */
export function PillarRow() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {PILLARS.map((p) => (
        <Link
          key={p.id}
          to={p.href}
          className="group relative flex h-full flex-col gap-2 rounded-2xl border-2 border-border/60 bg-card p-4 shadow-pop transition-all hover:-translate-y-1 hover:border-primary/40"
        >
          <span className="text-2xl" aria-hidden="true">
            {p.icon}
          </span>
          <p className="font-display text-sm font-bold text-foreground">{p.title}</p>
          <p className="flex-1 text-xs leading-snug text-muted-foreground">{p.promise}</p>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Open <ArrowRight className="size-3" />
          </span>
        </Link>
      ))}
    </div>
  );
}
