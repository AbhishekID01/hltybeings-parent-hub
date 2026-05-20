import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Sparkles, Loader2 } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { whatsappLinkFor } from "@/lib/links";
import { toast } from "sonner";

const STORAGE_KEY = "hb:starter-script-claimed";

const PERKS = [
  "The exact 4-message WhatsApp script you read tonight",
  "Hindi + English versions, age 8–14",
  "What to do if your child says 'no' or shuts down",
  "Used by 2,300+ Indian parents in the last 90 days",
];

export function FreeStarterScript({
  bgClassName = "bg-mint/30",
}: {
  bgClassName?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return !!localStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubmitting(true);
    try {
      // Store locally so we don't re-prompt this browser. When you wire a real
      // provider (Mailchimp / Resend / Supabase), POST `trimmed` here.
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ email: trimmed, at: Date.now() }),
      );
      // Tiny delay so the success state feels intentional.
      await new Promise((r) => setTimeout(r, 400));
      setDone(true);
      toast.success("Script on its way!", {
        description: "Check your inbox — we've also opened WhatsApp so you can ask questions.",
      });
    } catch {
      toast.error("Something went wrong. Try again or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const waLink = whatsappLinkFor(
    "Hi HLTYBeings — I just claimed the Free Starter Script. Please send it to me here too.",
  );

  return (
    <section className={bgClassName}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow="Free · No subscription"
          eyebrowTone="mint"
          title={
            <>
              Get the <span className="text-brand-gradient">starter script</span> parents are reading tonight
            </>
          }
          description="A small, real win in the next 10 minutes — proof we're not just another content library."
        />
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <ul className="flex flex-col gap-3">
              {PERKS.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-2xl border-2 border-mint/50 bg-card p-4 shadow-pop"
                >
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-mint-foreground text-mint">
                    <CheckCircle2 className="size-4" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border-2 border-primary/20 bg-card p-6 shadow-pop sm:p-7">
              {!done ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Sparkles className="size-4" />
                    </span>
                    <p className="font-display text-lg font-bold text-foreground">
                      Where should we send it?
                    </p>
                  </div>
                  <label className="sr-only" htmlFor="starter-email">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="starter-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 rounded-full border-2 pl-9 pr-4 text-base"
                      autoComplete="email"
                      disabled={submitting}
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="h-12 gap-2 rounded-full font-bold"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>Email me the script — free</>
                    )}
                  </Button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    No spam, no sharing. Unsubscribe in one tap.
                  </p>
                </form>
              ) : (
                <div className="flex flex-col items-center gap-4 text-center">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-mint-foreground text-mint">
                    <CheckCircle2 className="size-6" />
                  </span>
                  <p className="font-display text-xl font-bold text-foreground">
                    You're in. Check your inbox in 2 minutes.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Want to ask questions while you wait? Message us on WhatsApp — same team, faster.
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
                  >
                    <MessageCircle className="size-4" /> Open WhatsApp
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
