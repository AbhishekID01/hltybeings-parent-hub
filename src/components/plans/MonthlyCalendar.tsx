import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { MONTHLY_CALENDAR } from "@/data/monthly-calendar";

/** 4-week visual calendar of recurring drops. */
export function MonthlyCalendar() {
  return (
    <div className="rounded-3xl border-2 border-border/60 bg-card p-5 shadow-pop sm:p-7">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {MONTHLY_CALENDAR.map((week) => (
          <div key={week.label} className="rounded-2xl bg-primary-soft/30 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
              {week.label}
            </p>
            <ul className="mt-3 space-y-2">
              {week.items.map((item) => (
                <li
                  key={`${week.label}-${item.day}-${item.label}`}
                  className="flex items-start gap-2 rounded-xl bg-card p-2.5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-base">
                    {item.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {item.day}
                    </p>
                    <p className="text-xs font-semibold text-foreground">{item.label}</p>
                  </div>
                  {item.paid && (
                    <Lock
                      className="mt-1 size-3 shrink-0 text-primary"
                      aria-label="Members only"
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-xs text-muted-foreground">
        <Lock className="mr-1 inline size-3 -translate-y-0.5 text-primary" />
        Members-only items unlock on{" "}
        <Link to="/plans" className="font-semibold text-primary hover:underline">
          Family
        </Link>{" "}
        and above.
      </p>
    </div>
  );
}
