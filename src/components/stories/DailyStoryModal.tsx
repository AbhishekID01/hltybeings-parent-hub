import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { getDateKey, getStoryOfTheDay, type PositiveStory } from "@/data/positive-stories";

const SEEN_KEY_PREFIX = "hltybeings:story-seen:";
const OPEN_DELAY_MS = 1_500;

function isSkippedRoute(pathname: string): boolean {
  return (
    pathname.startsWith("/stories") ||
    pathname.startsWith("/risk-scan") ||
    pathname.startsWith("/crisis-pack") ||
    pathname.startsWith("/urgent")
  );
}

export function DailyStoryModal() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [story] = useState<PositiveStory>(() => getStoryOfTheDay());

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isSkippedRoute(pathname)) return;

    const key = SEEN_KEY_PREFIX + getDateKey();
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      return;
    }

    const t = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(t);
    // Only run on first mount per session/route — pathname guard above handles route changes
  }, [pathname]);

  const markSeen = () => {
    try {
      localStorage.setItem(SEEN_KEY_PREFIX + getDateKey(), "1");
    } catch {
      /* ignore */
    }
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) markSeen();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="rounded-3xl border-2 sm:max-w-lg">
        <DialogHeader>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            <Sparkles className="size-3.5" /> Story of the day
          </span>
          <DialogTitle className="mt-3 font-display text-2xl font-bold leading-snug text-foreground">
            {story.headline}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-foreground/75">
            {story.oneLiner}
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-2xl bg-muted/40 p-3 text-xs">
          <p className="font-bold text-foreground">{story.protagonist}</p>
          <p className="text-muted-foreground">
            {story.city} · {story.outcome}
          </p>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            className="rounded-full"
          >
            Maybe later
          </Button>
          <Button asChild className="gap-1 rounded-full">
            <Link
              to="/stories/$slug"
              params={{ slug: story.slug }}
              onClick={markSeen}
            >
              Read full story <ArrowRight className="size-4" />
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
