import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldAlert,
  MessageCircle,
  Clock,
  CheckCircle2,
  Calendar,
  FileText,
  ArrowRight,
  Phone,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { CRISIS_PACK, formatCrisisPackPrice } from "@/data/plans";
import { crisisPackLink } from "@/lib/links";

export const Route = createFileRoute("/crisis-pack")({
  head: () => ({
    meta: [
      { title: "Crisis Pack — 7-day intensive parent coaching | HLTYBeings" },
      {
        name: "description",
        content:
          "One-time ₹2,999. A 7-day intensive when something serious just happened — sextortion, addiction signs, viral challenges. Same-day coach, action plan, no subscription.",
      },
      { property: "og:title", content: "HLTYBeings Crisis Pack — 7-day parent intensive" },
      {
        property: "og:description",
        content:
          "₹2,999 one-time. 7 days of intensive parent coaching when something serious just happened. No subscription required.",
      },
    ],
  }),
  component: CrisisPackPage,
});

const TIMELINE = [
  { day: "Day 0", title: "You message us on WhatsApp", body: "Tell us what happened in 1–2 lines. We assign you a coach within 4 hours." },
  { day: "Day 1", title: "30-min intake video call", body: "Booked within 24 hours. Coach listens, asks the right questions, drafts your action plan." },
  { day: "Day 1–7", title: "Daily WhatsApp check-ins", body: "Your coach messages you every day with the next step, scripts and adjustments." },
  { day: "Day 2", title: "Custom action plan PDF", body: "Written, specific to your child and your situation. Yours to keep forever." },
  { day: "Day 3", title: "Emergency scripts unlocked", body: "Police complaint template, school letter, doctor referral list — ready when you need them." },
  { day: "Day 14", title: "Follow-up message", body: "We check in a week after the pack ends. What worked? What to keep doing? No upsell pressure." },
];

const FAQ = [
  {
    q: "How is this different from Urgent Help (₹499)?",
    a: "Urgent Help is one WhatsApp coaching session for one moment of crisis (the next 30 minutes). Crisis Pack is a 7-day structured intensive with daily contact, a video call, a written action plan and emergency document templates — for situations where you need a real plan over a week, not just one conversation.",
  },
  {
    q: "Why ₹2,999 — and is it really one-time?",
    a: "Yes, one-time. No auto-renew, no subscription trap. ₹2,999 covers a coach's time for a full week including a video call. We priced it deliberately at less than two months of Family+ so parents who refuse subscriptions can still get real help in a real moment.",
  },
  {
    q: "What if my situation is too sensitive to type?",
    a: "Just message 'CRISIS' on WhatsApp. The coach will video-call you and you can talk through everything voice-only. We never store or share your child's details.",
  },
  {
    q: "Can I upgrade to Family+ after the pack?",
    a: "Yes — and we'll deduct ₹999 from your first month if you choose to. But there's no obligation. Many parents use the Crisis Pack once and never need us again.",
  },
  {
    q: "Is this only for India?",
    a: "Right now, yes — coaches are India-time (9am–9pm IST) and the emergency templates are Indian (police forms, CBSE/state board language, etc.). Email us if you're outside India and we'll route you to relevant resources.",
  },
];

function CrisisPackPage() {
  const ctaLink = crisisPackLink();

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative bg-destructive/10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-10 left-1/4 size-32 blob-1 bg-berry/10" />
          <div className="absolute bottom-0 right-1/4 size-40 blob-2 bg-destructive/10" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-destructive/30 bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-destructive shadow-sm">
              <ShieldAlert className="size-3.5" /> Crisis Pack · One-time
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
              Something serious just happened. <br className="hidden sm:block" />
              <span className="text-destructive">You need a real plan, not a brochure.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              7 days of intensive parent coaching — same-day reply, video call, written action plan,
              emergency scripts. <strong className="text-foreground">{formatCrisisPackPrice()} one-time.</strong>{" "}
              No subscription, no auto-renew.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-destructive px-7 py-3.5 text-base font-bold text-destructive-foreground shadow-lg transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-5" /> {CRISIS_PACK.ctaText}
              </a>
              <Link
                to="/urgent"
                className="inline-flex items-center justify-center gap-1 rounded-full border-2 border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-destructive/40"
              >
                Just need help right now? Try Urgent Help (₹499) <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={280}>
            <p className="mt-5 max-w-2xl text-xs text-muted-foreground">
              In immediate danger? Please call India Childline <strong>1098</strong> or local
              emergency services first.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="bg-card">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Use this if"
            eyebrowTone="berry"
            title={<>If <span className="text-brand-gradient">any of these</span> describe tonight</>}
            description="Crisis Pack exists for the moments that don't fit a subscription drip — one situation, one week, one expert."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {CRISIS_PACK.bestFor.map((s, i) => (
              <Reveal key={s} delay={i * 50}>
                <li className="flex items-start gap-3 rounded-2xl border-2 border-border/60 bg-background p-4 shadow-pop">
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <ShieldAlert className="size-4" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{s}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="What you get"
            eyebrowTone="primary"
            title={<>Everything in the <span className="text-brand-gradient">7-day pack</span></>}
            description="Designed for the parent who wants help, not homework."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {CRISIS_PACK.includes.map((line, i) => (
              <Reveal key={line} delay={i * 40}>
                <div className="flex items-start gap-3 rounded-2xl bg-mint/20 p-5 shadow-pop">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mint-foreground text-mint">
                    <CheckCircle2 className="size-4" />
                  </span>
                  <p className="text-sm font-semibold leading-snug text-foreground">{line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — TIMELINE */}
      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="How it works"
            eyebrowTone="sky"
            title={<>Day-by-day, <span className="text-brand-gradient">what to expect</span></>}
          />
          <ol className="mt-10 space-y-4">
            {TIMELINE.map((step, i) => {
              const Icon = i === 0 ? MessageCircle : i === 1 ? Phone : i === 3 ? FileText : i === 4 ? ShieldAlert : Calendar;
              return (
                <Reveal key={step.day} delay={i * 50}>
                  <li className="flex gap-4 rounded-2xl border-2 border-border/60 bg-background p-5 shadow-pop">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">{step.day}</p>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* PRICE / CTA STRIP */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border-2 border-destructive/30 bg-gradient-to-br from-berry/10 to-card p-8 text-center shadow-pop sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-destructive">
                <Sparkles className="size-3" /> One-time payment
              </span>
              <p className="mt-5 font-display text-5xl font-bold text-foreground sm:text-6xl">
                {formatCrisisPackPrice()}
              </p>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">
                {CRISIS_PACK.cadenceLabel}
              </p>
              <ul className="mt-6 grid gap-2 text-left sm:grid-cols-2">
                {[
                  { icon: Clock, text: "Reply in 4 hours" },
                  { icon: Phone, text: "30-min video call" },
                  { icon: FileText, text: "Custom action plan PDF" },
                  { icon: ShieldAlert, text: "Emergency document templates" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2 rounded-xl bg-card/60 px-3 py-2 text-sm font-semibold text-foreground">
                    <Icon className="size-4 text-destructive" /> {text}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href={ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-destructive px-7 py-3.5 text-base font-bold text-destructive-foreground shadow-lg transition hover:-translate-y-0.5"
                >
                  <MessageCircle className="size-5" /> {CRISIS_PACK.ctaText}
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Pay only after your coach confirms they can help with your specific situation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CRISIS PACK vs FAMILY+ */}
      <section className="bg-card">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Compare"
            eyebrowTone="primary"
            title={<>Crisis Pack vs <span className="text-brand-gradient">Family+</span></>}
            description="One incident vs. ongoing support — pick what matches your reality."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="flex h-full flex-col gap-3 rounded-3xl border-2 border-destructive/30 bg-gradient-to-br from-berry/10 to-card p-6 shadow-pop">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-destructive px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-destructive-foreground shadow-sm">
                One-time · {formatCrisisPackPrice()}
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">Crisis Pack</h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Best when something <strong>specific just happened</strong> and you need a real plan
                this week. No subscription. Use it once, walk away.
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                <li className="flex gap-2 text-foreground/85"><span className="text-destructive">✓</span> 7 days of intensive contact</li>
                <li className="flex gap-2 text-foreground/85"><span className="text-destructive">✓</span> One specific situation</li>
                <li className="flex gap-2 text-foreground/85"><span className="text-destructive">✓</span> Emergency document templates</li>
                <li className="flex gap-2 text-foreground/85"><span className="text-destructive">✓</span> Walk away after day 14</li>
              </ul>
            </article>
            <article className="flex h-full flex-col gap-3 rounded-3xl border-2 border-primary/40 bg-primary-soft p-6 shadow-pop">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                Subscription · ₹1,999/mo
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">Family+</h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Best when you want a coach <strong>in your corner ongoing</strong> — for the slow
                slips, not just the loud crises.
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                <li className="flex gap-2 text-foreground/85"><span className="text-primary">✓</span> Same coach every week</li>
                <li className="flex gap-2 text-foreground/85"><span className="text-primary">✓</span> Weekly 15-min check-in call</li>
                <li className="flex gap-2 text-foreground/85"><span className="text-primary">✓</span> Trend Radar push alerts</li>
                <li className="flex gap-2 text-foreground/85"><span className="text-primary">✓</span> Cancel anytime</li>
              </ul>
              <Button asChild variant="outline" className="mt-3 gap-2 rounded-full border-2 font-semibold">
                <Link to="/plans">See Family+ →</Link>
              </Button>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="FAQ"
            eyebrowTone="mint"
            title={<>Common <span className="text-brand-gradient">questions</span></>}
          />
          <div className="mt-10 space-y-3">
            {FAQ.map((item, i) => (
              <Reveal key={item.q} delay={i * 30}>
                <details className="group rounded-2xl border-2 border-border/60 bg-card p-5 shadow-pop">
                  <summary className="cursor-pointer list-none font-display text-base font-bold text-foreground">
                    {item.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-card">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <Reveal>
            <ShieldAlert className="mx-auto size-10 text-destructive" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Don't figure this out alone. <br />
              <span className="text-destructive">A coach is one tap away.</span>
            </h2>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-destructive px-6 py-3 text-sm font-bold text-destructive-foreground transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" /> {CRISIS_PACK.ctaText}
              </a>
              <Button asChild variant="outline" size="lg" className="gap-2 rounded-full border-2 font-semibold">
                <Link to="/plans">Or see ongoing plans <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
