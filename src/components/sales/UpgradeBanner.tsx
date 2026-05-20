import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { buyPlanForLink, buyPlanLink } from "@/lib/links";
import { getPlan, type PlanId } from "@/data/plans";
import { type Upsell } from "@/data/upsell-map";

export function UpgradeBanner({
  upsell,
  /** Optional context — appears in the WhatsApp message as "to help with: <context>". */
  context,
  className,
  size = "md",
}: {
  upsell: Upsell;
  context?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const plan = getPlan(upsell.recommend);
  const href = context
    ? buyPlanForLink(upsell.recommend, context)
    : buyPlanLink(upsell.recommend);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-start gap-4 overflow-hidden rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary-soft via-card to-sky/30 shadow-pop transition-all hover:-translate-y-0.5 hover:border-primary/60",
        size === "sm" && "p-3",
        size === "md" && "p-4 sm:p-5",
        size === "lg" && "p-5 sm:p-7",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Sparkles className="size-5" />
      </span>
      <div className="flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
          {plan.name} plan · {plan.priceInr === 0 ? "Free" : `₹${plan.priceInr}/${plan.cadence === "year" ? "yr" : "mo"}`}
        </p>
        <p className="mt-0.5 font-display text-base font-bold leading-snug text-foreground sm:text-lg">
          {upsell.headline}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-foreground/75">
          {upsell.body}
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary">
          {upsell.ctaText} <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

export function MiniUpgradeBanner({
  planId,
  context,
  label,
}: {
  planId: PlanId;
  context: string;
  label?: string;
}) {
  const plan = getPlan(planId);
  return (
    <a
      href={buyPlanForLink(planId, context)}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border-2 border-primary/30 bg-card px-3.5 py-1.5 text-xs font-bold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary/60"
    >
      <Sparkles className="size-3.5" />
      {label ?? `Get a ${plan.name} plan for this`}
      <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
    </a>
  );
}
