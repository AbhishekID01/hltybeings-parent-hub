import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { whatsappLinkFor } from "@/lib/links";

const WORRIES = [
  "Gaming",
  "Screens",
  "Bullying",
  "Mental health",
  "Culture / slang",
  "Online safety",
] as const;

export function PrimaryWaitlistCTA() {
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const toggle = (w: string) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(w)) next.delete(w);
      else next.add(w);
      return next;
    });
  };

  const waLink = whatsappLinkFor(
    picked.size
      ? `Hi HLTYBeings — I'd like to start. My top concerns: ${[...picked].join(", ")}.`
      : "Hi HLTYBeings — I'd like to start. Please send me tonight's first move.",
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-soft via-card to-mint/40">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
            Join 2,000+ Indian families
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
            Try free. <span className="text-brand-gradient">Upgrade when ready.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Tell us what worries you most — we'll send tonight's first move on WhatsApp,
            tailored to that exact concern.
          </p>
        </div>

        <fieldset className="mt-10">
          <legend className="sr-only">Pick your top concerns</legend>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {WORRIES.map((w) => {
              const on = picked.has(w);
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => toggle(w)}
                  aria-pressed={on}
                  className={[
                    "rounded-full border-2 px-4 py-2 text-sm font-bold transition-all",
                    on
                      ? "border-primary bg-primary text-primary-foreground shadow-pop"
                      : "border-border/60 bg-card text-foreground hover:border-primary/40",
                  ].join(" ")}
                >
                  {on ? "✓ " : ""}
                  {w}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton size="lg" label="Send me tonight's plan" className="" />
          <Button
            asChild
            size="lg"
            variant="outline"
            className="gap-2 rounded-full border-2 font-semibold"
          >
            <Link to="/risk-scan">
              Take the 2-min scan first <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            Prefer one click?
          </a>{" "}
          End-to-end private. No ads. No data selling.
        </p>
      </div>
    </section>
  );
}
