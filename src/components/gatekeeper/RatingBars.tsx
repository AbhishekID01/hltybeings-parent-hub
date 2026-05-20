import { RISK_LABELS, type RiskScores } from "@/data/gatekeeper/types";
import { cn } from "@/lib/utils";

const TONES = [
  "bg-mint/60",
  "bg-mint/70",
  "bg-sun/70",
  "bg-berry/60",
  "bg-destructive/70",
];

export function RatingBars({ risks }: { risks: RiskScores }) {
  const keys = Object.keys(RISK_LABELS) as (keyof RiskScores)[];
  return (
    <ul className="space-y-1.5">
      {keys.map((k) => {
        const v = risks[k];
        return (
          <li key={k} className="flex items-center gap-2 text-xs">
            <span className="w-28 shrink-0 font-semibold text-muted-foreground">{RISK_LABELS[k]}</span>
            <div className="flex flex-1 gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={cn(
                    "h-2 flex-1 rounded-full",
                    n <= v ? TONES[v - 1] : "bg-muted",
                  )}
                />
              ))}
            </div>
            <span className="w-6 text-right font-bold text-foreground">{v}</span>
          </li>
        );
      })}
    </ul>
  );
}
