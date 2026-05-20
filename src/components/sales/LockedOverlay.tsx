import { Lock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { buyPlanLink } from "@/lib/links";
import { getPlan, type PlanId } from "@/data/plans";

/**
 * Wraps locked content with a blurred overlay + upgrade CTA.
 * Use as a sibling, not a parent — the wrapper positions the overlay absolutely.
 */
export function LockedOverlay({
  planId,
  headline,
  body,
  ctaText,
  className,
}: {
  planId: PlanId;
  headline: string;
  body?: string;
  ctaText?: string;
  className?: string;
}) {
  const plan = getPlan(planId);
  return (
    <div
      className={cn(
        "absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-[inherit] bg-card/85 p-5 text-center backdrop-blur-md",
        className,
      )}
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-pop">
        <Lock className="size-5" />
      </span>
      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
        {plan.name} · ₹{plan.priceInr}/{plan.cadence === "year" ? "yr" : "mo"}
      </p>
      <p className="font-display text-base font-bold leading-snug text-foreground">
        {headline}
      </p>
      {body && <p className="text-xs leading-relaxed text-muted-foreground">{body}</p>}
      <a
        href={buyPlanLink(planId)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition hover:-translate-y-0.5"
      >
        {ctaText ?? `Unlock with ${plan.name}`} <ArrowRight className="size-3.5" />
      </a>
    </div>
  );
}

/** A small inline lock chip — used on tile thumbnails. */
export function LockChip({ planId }: { planId: PlanId }) {
  const plan = getPlan(planId);
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
      <Lock className="size-3" /> {plan.name}
    </span>
  );
}
