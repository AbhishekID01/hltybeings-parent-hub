import { cn } from "@/lib/utils";
import {
  type Plan,
  cadenceLabel,
  effectiveMonthly,
  formatInr,
} from "@/data/plans";

const TONE_RING: Record<Plan["tone"], string> = {
  primary: "border-primary/40 from-primary-soft to-card",
  mint: "border-mint-foreground/30 from-mint/40 to-card",
  berry: "border-berry/30 from-berry/15 to-card",
  sun: "border-sun-foreground/30 from-sun/40 to-card",
};

const TONE_BADGE: Record<Plan["tone"], string> = {
  primary: "bg-primary text-primary-foreground",
  mint: "bg-mint-foreground text-card",
  berry: "bg-berry text-primary-foreground",
  sun: "bg-sun-foreground text-card",
};

export function PlanCard({
  plan,
  compact = false,
  children,
  className,
}: {
  plan: Plan;
  /** Smaller card layout used in footer / sidebar grids. */
  compact?: boolean;
  /** Slot for the CTA — usually a Button or anchor. */
  children?: React.ReactNode;
  className?: string;
}) {
  const monthlyEq = effectiveMonthly(plan);
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-gradient-to-br p-6 shadow-pop transition-all hover:-translate-y-1",
        TONE_RING[plan.tone],
        plan.highlight && "ring-4 ring-primary/30",
        className,
      )}
    >
      {plan.badge && (
        <span
          className={cn(
            "absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-sm",
            TONE_BADGE[plan.tone],
          )}
        >
          {plan.badge}
        </span>
      )}

      <div className="flex items-center gap-3">
        <span className="text-4xl">{plan.emoji}</span>
        <div>
          <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
          <p className="text-xs font-semibold text-muted-foreground">{plan.tagline}</p>
        </div>
      </div>

      <div className="mt-5 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold text-foreground">
          {plan.priceInr === 0 ? "Free" : formatInr(plan.priceInr)}
        </span>
        {plan.priceInr > 0 && (
          <span className="text-sm font-semibold text-muted-foreground">
            {cadenceLabel(plan.cadence)}
          </span>
        )}
        {plan.comparePriceInr && (
          <span className="ml-2 text-xs font-bold text-muted-foreground line-through">
            {formatInr(plan.comparePriceInr)}
          </span>
        )}
      </div>
      {monthlyEq && (
        <p className="mt-1 text-xs text-muted-foreground">
          ≈ {formatInr(monthlyEq)}/mo billed yearly
        </p>
      )}

      {!compact && (
        <ul className="mt-5 flex-1 space-y-2 text-sm">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-foreground/85">
              <span className="mt-0.5 text-primary">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      {children && <div className="mt-6">{children}</div>}
    </article>
  );
}
