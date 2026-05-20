import { useState } from "react";
import { Mail, MessageCircle, Sparkles } from "lucide-react";
import { z } from "zod";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { notifyLaunchLink, WHATSAPP_URL } from "@/lib/links";
import { toast } from "sonner";

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address")
  .max(255);

export type ComingSoonStubProps = {
  /** Page title — e.g. "Trend Radar". */
  feature: string;
  emoji: string;
  /** When this feature ships, in plain English ("June 2026"). */
  launchLabel: string;
  /** 1-line tagline shown under the title. */
  tagline: string;
  /** 3 short bullets describing what subscribers will get every week. */
  bullets: string[];
  /** Optional cross-link bullet (e.g. "Already a Family member? You'll get this automatically."). */
  memberNote?: string;
  /** Founder note — short, signed. */
  founderNote: string;
};

export function ComingSoonStub({
  feature,
  emoji,
  launchLabel,
  tagline,
  bullets,
  memberNote,
  founderNote,
}: ComingSoonStubProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Invalid email");
      return;
    }
    setSubmitted(true);
    toast.success("You're on the list", {
      description: `We'll WhatsApp you when ${feature} launches.`,
    });
    // Open WhatsApp with the prefilled message so the team can capture the email.
    window.open(notifyLaunchLink(feature, result.data), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[8%] top-20 size-16 blob-1 bg-mint/60 animate-float" />
          <div className="absolute right-[10%] top-28 size-20 blob-2 bg-sun/70 animate-float-slow" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-card/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              <Sparkles className="size-3.5" /> Launching {launchLabel}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
              <span aria-hidden="true">{emoji} </span>
              {feature}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {tagline}
            </p>
          </Reveal>
        </div>
        <svg
          className="block w-full text-card"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto grid max-w-4xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Every week, you'll get"
              eyebrowTone="primary"
              title={<>Here's <span className="text-brand-gradient">what's coming</span></>}
              align="left"
            />
            <ul className="mt-6 space-y-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 rounded-2xl border-2 border-border/50 bg-background p-4"
                >
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    ✓
                  </span>
                  <span className="text-sm font-semibold text-foreground">{b}</span>
                </li>
              ))}
            </ul>
            {memberNote && (
              <p className="mt-5 rounded-2xl bg-mint/30 px-4 py-3 text-sm font-semibold text-foreground">
                💎 {memberNote}
              </p>
            )}
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-3xl border-2 border-primary/30 bg-primary-soft/40 p-6 shadow-pop sm:p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Get notified
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                Tell me first when {feature} is live
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We'll send one WhatsApp / email when it launches. No spam, ever.
              </p>
              <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3">
                <label htmlFor="notify-email" className="sr-only">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="notify-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    disabled={submitted}
                    maxLength={255}
                    className="pl-9"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitted}
                  className="w-full gap-2 rounded-full font-bold"
                >
                  <MessageCircle className="size-4" />
                  {submitted ? "Sent — we'll WhatsApp you" : "Notify me"}
                </Button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline"
                >
                  Or message us directly →
                </a>
              </form>
            </div>

            <p className="mt-4 rounded-2xl border border-border/50 bg-card p-4 text-xs leading-relaxed text-muted-foreground">
              <span className="font-bold text-foreground">A note from the founder.</span>{" "}
              {founderNote}
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
