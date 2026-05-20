import type { Challenge } from "@/data/awareness";
import { RiskBadge } from "./RiskBadge";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChallengeCard({
  challenge,
  onClick,
}: {
  challenge: Challenge;
  onClick: () => void;
}) {
  const risk = challenge.risk ?? 0;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex w-full flex-col gap-3 overflow-hidden rounded-3xl border-2 border-border/60 bg-card p-5 text-left transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop"
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1.5",
          risk === 5 && "bg-risk-5",
          risk === 4 && "bg-risk-4",
          risk === 3 && "bg-risk-3",
          risk === 2 && "bg-risk-2",
          risk === 1 && "bg-risk-1",
        )}
      />
      <div className="flex items-start justify-between gap-3 pt-1">
        <h3 className="font-display text-lg font-bold leading-tight text-foreground">
          {challenge.name}
        </h3>
        <RiskBadge risk={challenge.risk} size="sm" showLabel={false} />
      </div>
      {challenge.description && (
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {challenge.description}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        {challenge.category && (
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
            {challenge.category}
          </span>
        )}
        {challenge.status && (
          <span className="rounded-full bg-sun/40 px-2.5 py-0.5 text-[11px] font-semibold text-sun-foreground">
            {challenge.status}
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-0.5 text-xs font-bold text-primary">
          Open <ChevronRight className="size-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}
