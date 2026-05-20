import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldAlert, X } from "lucide-react";

const STORAGE_KEY = "hb:crisis-banner-dismissed";
const COOLDOWN_DAYS = 3;

/**
 * Persistent crisis-help entry point. Dismissible (stored 3 days).
 * - Mobile: sticky to bottom, sits ABOVE the WhatsApp FAB area.
 * - Desktop: inline at top of viewport flow (compact pill-banner).
 */
export function CrisisHelpBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setVisible(true);
        return;
      }
      const dismissedAt = Number(raw);
      const ageDays = (Date.now() - dismissedAt) / (1000 * 60 * 60 * 24);
      if (ageDays > COOLDOWN_DAYS) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Crisis help"
      className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-2xl sm:bottom-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
    >
      <div className="flex items-center gap-3 rounded-2xl border-2 border-destructive/30 bg-destructive px-4 py-3 text-destructive-foreground shadow-lg">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-destructive-foreground/15">
          <ShieldAlert className="size-5" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold leading-tight">Urgent? Talk to a coach in 15 min.</p>
          <p className="text-[11px] leading-snug opacity-90">
            One-off ₹499 · No subscription · India 9am–11pm IST
          </p>
        </div>
        <Link
          to="/urgent"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-destructive-foreground px-3 py-1.5 text-xs font-bold text-destructive transition hover:-translate-y-0.5"
        >
          Get help
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss crisis help banner"
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-destructive-foreground/80 transition hover:bg-destructive-foreground/15 hover:text-destructive-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
