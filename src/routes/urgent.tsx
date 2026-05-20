import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldAlert,
  MessageCircle,
  Clock,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { whatsappLinkFor, crisisPackLink } from "@/lib/links";
import { formatCrisisPackPrice } from "@/data/plans";

export const Route = createFileRoute("/urgent")({
  head: () => ({
    meta: [
      { title: "Urgent help — Talk to a parent coach in 15 minutes | HLTYBeings" },
      {
        name: "description",
        content:
          "In a crisis tonight? Get a real parent coach on WhatsApp in 15 minutes. One-off ₹499. No subscription. India 9am–11pm IST.",
      },
      { property: "og:title", content: "Urgent parent coaching — HLTYBeings" },
      {
        property: "og:description",
        content:
          "If something happened tonight — strangers in DMs, hidden apps, scary content — get a real coach on WhatsApp in 15 minutes.",
      },
    ],
  }),
  component: UrgentPage,
});

const URGENT_LINK = whatsappLinkFor(
  "URGENT — I need a parent coach now. My child is age ___ and what just happened is: ___",
);

const SCENARIOS = [
  "Child found chatting with a stranger / adult online",
  "Inappropriate or scary content seen tonight",
  "Hidden apps, locked doors, or signs of a viral challenge",
  "Sextortion / blackmail / threatening messages",
  "Sudden behaviour change you can't explain",
  "You don't know what to say in the next 30 minutes",
];

const PROMISES = [
  { icon: Clock, text: "First reply within 15 minutes (9am–11pm IST)" },
  { icon: MessageCircle, text: "Real human coach — not a bot, not an article" },
  { icon: CheckCircle2, text: "Pay only after the coach confirms they can help" },
  { icon: ShieldAlert, text: "Confidential. We never share your story." },
];

function UrgentPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-destructive/10">
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-destructive/30 bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-destructive shadow-sm">
              <ShieldAlert className="size-3.5" /> Urgent help
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              Something happened tonight. <br className="hidden sm:block" />
              <span className="text-destructive">Talk to a coach in 15 minutes.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              One-off coaching call on WhatsApp. ₹499. No subscription. You don't have to figure this
              out alone at 11pm.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={URGENT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-destructive px-6 py-3.5 text-base font-bold text-destructive-foreground shadow-lg transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-5" /> Start urgent chat — ₹499
              </a>
              <p className="text-xs text-muted-foreground sm:max-w-xs">
                Pre-fills a WhatsApp message starting with <strong>URGENT</strong> so we route it
                straight to an on-call coach.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CRISIS PACK upsell — for parents who need more than a single session */}
      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <Reveal>
            <article className="flex flex-col gap-4 rounded-3xl border-2 border-destructive/30 bg-gradient-to-br from-berry/10 to-card p-6 shadow-pop sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-7">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-destructive">
                  <Calendar className="size-3" /> Need more than one session?
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground sm:text-xl">
                  Try the <span className="text-destructive">Crisis Pack</span> — 7 days of intensive coaching, {formatCrisisPackPrice()}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Daily WhatsApp check-ins, video call, custom action plan, emergency document templates. One-time payment.
                </p>
              </div>
              <Link
                to="/crisis-pack"
                className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border-2 border-destructive/40 bg-card px-5 py-2.5 text-sm font-bold text-destructive transition hover:-translate-y-0.5 hover:bg-destructive hover:text-destructive-foreground"
              >
                See Crisis Pack <ArrowRight className="size-4" />
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading
            eyebrow="Use this if"
            eyebrowTone="primary"
            title={<>Any of these <span className="text-brand-gradient">sound like tonight</span>?</>}
            description="If yes — don't wait. Get a coach now."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {SCENARIOS.map((s, i) => (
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

      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading
            eyebrow="Our promise"
            eyebrowTone="mint"
            title={<>What <span className="text-brand-gradient">you get</span> in the next 15 minutes</>}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PROMISES.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 60}>
                <div className="flex items-start gap-3 rounded-2xl bg-mint/20 p-5 shadow-pop">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mint-foreground text-mint">
                    <Icon className="size-4" />
                  </span>
                  <p className="text-sm font-semibold text-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <Reveal>
            <PhoneCall className="mx-auto size-10 text-destructive" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Still here? <span className="text-destructive">Tap below.</span>
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              You won't pay until the coach confirms they can help with your specific situation.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={URGENT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-destructive px-6 py-3 text-sm font-bold text-destructive-foreground transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" /> Start urgent chat
              </a>
              <Button asChild variant="outline" size="lg" className="gap-2 rounded-full border-2 font-semibold">
                <Link to="/plans">Not urgent — see plans <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              In immediate danger? Please call India Childline <strong>1098</strong> or local emergency services first.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
