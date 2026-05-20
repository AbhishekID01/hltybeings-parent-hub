import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

const KEY = "hlty.streak";

interface StreakState {
  count: number;
  lastDate: string; // YYYY-MM-DD
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function load(): StreakState {
  if (typeof window === "undefined") return { count: 0, lastDate: "" };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { count: 0, lastDate: "" };
    return JSON.parse(raw) as StreakState;
  } catch {
    return { count: 0, lastDate: "" };
  }
}

export function StreakBadge() {
  const [state, setState] = useState<StreakState>({ count: 0, lastDate: "" });

  useEffect(() => {
    setState(load());
  }, []);

  const isToday = state.lastDate === todayKey();

  function markToday() {
    const today = todayKey();
    if (state.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
    const next: StreakState = {
      lastDate: today,
      count: state.lastDate === yesterday ? state.count + 1 : 1,
    };
    localStorage.setItem(KEY, JSON.stringify(next));
    setState(next);
  }

  return (
    <button
      type="button"
      onClick={markToday}
      className={`group inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition-all ${
        isToday
          ? "border-sun-foreground/30 bg-sun text-sun-foreground"
          : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-pop"
      }`}
      aria-label="Mark today's healthy-habit streak"
    >
      <Flame className={`size-4 ${isToday ? "fill-current" : "text-primary"}`} />
      <span>
        {state.count > 0 ? `${state.count}-day streak` : "Start your streak"}
      </span>
      {!isToday && <span className="text-xs font-semibold text-muted-foreground">tap ✓</span>}
    </button>
  );
}
