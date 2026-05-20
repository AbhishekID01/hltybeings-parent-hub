import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Sparkles, ShieldAlert, X } from "lucide-react";

const STORAGE_KEY = "hlty.upgradeBar.dismissedAt";
const COOLDOWN_DAYS = 7;
const SCROLL_THRESHOLD = 0.4;
const MIN_SCROLL_PX = 600;

const HIDE_ON = ["/plans", "/contact", "/why-upgrade", "/crisis-pack", "/urgent"];
// Routes where parents are likely in distress — show Crisis Pack instead of generic upgrade.
const CRISIS_CONTEXT = ["/awareness/dangers", "/awareness/symptoms", "/awareness/challenges"];

export function StickyUpgradeBar() {
  const loc = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    if (typeof window === "undefined") return;
    if (HIDE_ON.some((p) => loc.pathname.startsWith(p))) return;

    // 7-day dismissal cooldown
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ts = parseInt(raw, 10);
        if (Date.now() - ts < COOLDOWN_DAYS * 24 * 60 * 60 * 1000) return;
      }
    } catch { /* noop */ }

    let armed = true;

    function onScroll() {
      if (!armed) return;
      const doc = document.documentElement;
      const scrolled = window.scrollY + window.innerHeight;
      const total = doc.scrollHeight;
      const denom = Math.max(1, total - window.innerHeight);
      const depth = (window.scrollY) / denom;

      if (depth >= SCROLL_THRESHOLD && scrolled >= MIN_SCROLL_PX) {
        armed = false;
        setVisible(true);
        window.removeEventListener("scroll", onScroll);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once in case the page is already scrolled (e.g. back navigation).
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [loc.pathname]);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch { /* noop */ }
  }

  if (!visible) return null;

  const isCrisis = CRISIS_CONTEXT.some((p) => loc.pathname.startsWith(p));

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-5"
      role="region"
      aria-label={isCrisis ? "Crisis Pack offer" : "Upgrade offer"}
    >
      <div
        className={
          "pointer-events-auto flex w-full max-w-3xl items-center gap-3 rounded-2xl border-2 bg-card/95 p-3 shadow-pop backdrop-blur sm:p-4 " +
          (isCrisis ? "border-destructive/40" : "border-primary/40")
        }
      >
        <span
          className={
            "grid size-9 shrink-0 place-items-center rounded-xl text-primary-foreground " +
            (isCrisis ? "bg-destructive" : "bg-primary")
          }
        >
          {isCrisis ? <ShieldAlert className="size-4" /> : <Sparkles className="size-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-bold text-foreground sm:text-base">
            {isCrisis ? "Something happening at home? Get real help in 7 days." : "Want a personal plan for your family?"}
          </p>
          <p className="hidden text-xs text-muted-foreground sm:block">
            {isCrisis ? "Crisis Pack — ₹2,999 one-time. Coach, video call, action plan." : "Tiers from ₹499/mo — Family, Family+ and Annual Saver."}
          </p>
        </div>
        <Link
          to={isCrisis ? "/crisis-pack" : "/plans"}
          onClick={dismiss}
          className={
            "inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-xs font-bold transition hover:-translate-y-0.5 sm:text-sm " +
            (isCrisis ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground")
          }
        >
          {isCrisis ? "See Crisis Pack" : "See plans"} <ArrowRight className="size-3.5" />
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
