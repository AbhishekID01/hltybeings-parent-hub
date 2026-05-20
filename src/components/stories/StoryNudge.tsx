import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles, X, ArrowRight } from "lucide-react";
import { getDateKey, getStoryOfTheDay, type PositiveStory } from "@/data/positive-stories";

const SEEN_KEY_PREFIX = "hltybeings:story-seen:";
const NUDGE_DELAY_MS = 25_000;

const TONE_BG: Record<PositiveStory["tone"], string> = {
  primary: "bg-primary-soft border-primary/30",
  mint: "bg-mint/40 border-mint/60",
  sun: "bg-sun/40 border-sun-foreground/30",
};

function isHiddenRoute(pathname: string): boolean {
  return (
    pathname.startsWith("/stories") ||
    pathname.startsWith("/risk-scan") ||
    pathname.startsWith("/crisis-pack") ||
    pathname.startsWith("/urgent")
  );
}

export function StoryNudge() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [story] = useState<PositiveStory>(() => getStoryOfTheDay());

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isHiddenRoute(pathname)) return;

    const key = SEEN_KEY_PREFIX + getDateKey();
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      return;
    }

    const t = window.setTimeout(() => setVisible(true), NUDGE_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [pathname]);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(SEEN_KEY_PREFIX + getDateKey(), "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      role="complementary"
      aria-label="Story of the day"
      className="fixed bottom-24 right-4 z-40 w-[min(22rem,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-4 duration-500 sm:bottom-6 sm:right-6"
    >
      <div
        className={`relative rounded-3xl border-2 p-5 shadow-pop ${TONE_BG[story.tone]}`}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss story"
          className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-card/70 text-foreground/70 transition hover:bg-card hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-card/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-3" /> Story of the day
        </span>

        <h3 className="mt-3 line-clamp-2 font-display text-sm font-bold leading-snug text-foreground">
          {story.headline}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-foreground/75">
          {story.oneLiner}
        </p>

        <Link
          to="/stories/$slug"
          params={{ slug: story.slug }}
          onClick={dismiss}
          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
        >
          Read story <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
