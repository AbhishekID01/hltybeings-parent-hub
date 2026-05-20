import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { exitIntentLink } from "@/lib/links";
import { UPSELLS } from "@/data/upsell-map";
import { Sparkles, ArrowRight } from "lucide-react";

const STORAGE_KEY = "hlty.exitIntent.shownAt";
const COOLDOWN_HOURS = 24;
const SHOW_ON_PATHS = ["/awareness", "/playcards", "/assessments", "/guides", "/designs", "/resources"];

export function ExitIntentModal() {
  const loc = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px)").matches) return; // desktop only
    if (!SHOW_ON_PATHS.some((p) => loc.pathname.startsWith(p))) return;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ts = parseInt(raw, 10);
        if (Date.now() - ts < COOLDOWN_HOURS * 60 * 60 * 1000) return;
      }
    } catch { /* noop */ }

    let armed = false;
    const arm = setTimeout(() => { armed = true; }, 5000);

    function onLeave(e: MouseEvent) {
      if (!armed) return;
      if (e.clientY <= 0) {
        setOpen(true);
        try { localStorage.setItem(STORAGE_KEY, String(Date.now())); } catch { /* noop */ }
        document.removeEventListener("mouseout", onLeave);
      }
    }

    document.addEventListener("mouseout", onLeave);
    return () => {
      clearTimeout(arm);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [loc.pathname]);

  const upsell = UPSELLS.exitIntent;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md overflow-hidden rounded-3xl border-2 border-primary/30 p-0">
        <div className="bg-gradient-to-br from-primary-soft via-card to-sky/40 p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
            <Sparkles className="size-3" /> Free 5-min plan
          </span>
          <DialogHeader className="mt-4 space-y-2 text-left">
            <DialogTitle className="font-display text-2xl">{upsell.headline}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed">
              {upsell.body}
            </DialogDescription>
          </DialogHeader>
          <a
            href={exitIntentLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
          >
            {upsell.ctaText} <ArrowRight className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-3 block w-full text-center text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            No thanks — keep browsing
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
