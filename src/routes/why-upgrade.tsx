import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldAlert, MessageCircle, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PlanComparisonTable } from "@/components/sales/PlanComparisonTable";
import { CoachProfiles } from "@/components/site/CoachProfiles";
import { PillarRow } from "@/components/plans/PillarRow";
import { Button } from "@/components/ui/button";
import { buyPlanForLink } from "@/lib/links";

export const Route = createFileRoute("/why-upgrade")({
  head: () => ({
    meta: [
      { title: "Why upgrade — Free vs Paid | HLTYBeings" },
      {
        name: "description",
        content: "Real parent scenarios mapped to the right HLTYBeings plan. Free vs Family vs Family+ explained.",
      },
      { property: "og:title", content: "Free vs Paid — HLTYBeings" },
      {
        property: "og:description",
        content: "See which HLTYBeings plan matches your situation — picked by real parent scenarios.",
      },
    ],
  }),
  component: WhyUpgradePage,
});

const SCENARIOS = [
  {
    title: "My child is on Snapchat at 11",
    body: "Worried about disappearing messages, sextortion risk, Snap Map location. Need platform-specific guidance.",
    tier: "family" as const,
    context: "11-year-old on Snapchat",
  },
  {
    title: "I think my teen is gaming too much",
    body: "Hours a day, mood swings after play, dropping grades. Need a structured reset, not bans.",
    tier: "family" as const,
    context: "teen excessive gaming",
  },
  {
    title: "I found burns / locked doors / hidden apps",
    body: "Real signs of a viral challenge. Need 1:1 help right now, not a brochure.",
    tier: "family_plus" as const,
    context: "high-risk warning signs at home",
  },
  {
    title: "We're a family of three kids, ages 7, 11, 14",
    body: "Different rules, different platforms, different conversations. Want one source of truth + price-lock.",
    tier: "annual" as const,
    context: "multi-child family routine",
  },
  {
    title: "I just want to know what's out there",
    body: "Casual learning. Browse the awareness hub when you have time.",
    tier: "free" as const,
    context: "general awareness",
  },
  {
    title: "Post-incident — child was caught up in something",
    body: "Need recovery plan + ongoing coaching, not just info. Trust is rebuilding.",
    tier: "family_plus" as const,
    context: "post-incident recovery",
  },
];

const TIER_TONE: Record<string, string> = {
  free: "border-mint/40 bg-mint/15",
  family: "border-primary/40 bg-primary-soft",
  family_plus: "border-berry/40 bg-berry/10",
  annual: "border-sun-foreground/30 bg-sun/30",
};

const TIER_LABEL: Record<string, string> = {
  free: "Free",
  family: "Family · ₹499/mo",
  family_plus: "Family+ · ₹1,999/mo",
  annual: "Annual Saver · ₹17,990/yr",
};

function WhyUpgradePage() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-card/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              <ShieldAlert className="size-3.5" /> Find your fit
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Pick the plan that <span className="text-brand-gradient">matches your situation</span>.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Real parent scenarios — see which tier solves yours fastest.
            </p>
          </Reveal>
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* 5 PILLARS — what you get every month */}
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="What you get"
            eyebrowTone="primary"
            title={<>Five <span className="text-brand-gradient">monthly pillars</span></>}
            description="Every paid plan delivers across these five pillars on a predictable rhythm."
          />
          <div className="mt-10">
            <PillarRow />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Scenarios"
            eyebrowTone="primary"
            title={<>If this is you, <span className="text-brand-gradient">start here</span></>}
            description="Each card is a real parent situation. Tap to start a WhatsApp chat with the matching plan."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {SCENARIOS.map((s, i) => (
              <Reveal key={s.title} delay={i * 50}>
                <article className={`flex h-full flex-col gap-3 rounded-3xl border-2 p-6 shadow-pop ${TIER_TONE[s.tier]}`}>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-card px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-sm">
                    <Sparkles className="size-3" /> {TIER_LABEL[s.tier]}
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-foreground">{s.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-foreground/80">{s.body}</p>
                  {s.tier === "free" ? (
                    <Button asChild variant="outline" className="mt-2 w-full gap-2 rounded-full border-2 font-semibold">
                      <Link to="/awareness">Browse Awareness Hub <ArrowRight className="size-4" /></Link>
                    </Button>
                  ) : (
                    <a
                      href={buyPlanForLink(s.tier, s.context)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
                    >
                      <MessageCircle className="size-4" /> Start on WhatsApp
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CRISIS PACK vs FAMILY+ */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="One-time vs ongoing"
            eyebrowTone="berry"
            title={<>Crisis Pack vs <span className="text-brand-gradient">Family+</span></>}
            description="Both give you a real coach. The difference is one week vs. an ongoing relationship."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="flex h-full flex-col gap-3 rounded-3xl border-2 border-destructive/30 bg-gradient-to-br from-berry/10 to-card p-6 shadow-pop">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-destructive px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-destructive-foreground shadow-sm">
                Crisis Pack · ₹2,999 one-time
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">When something just happened</h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Sextortion, addiction signs, viral challenge, exam meltdown. You need 7 days of
                intensive help and then to walk away.
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
                <li>✓ Reply in 4 hours, video call in 24</li>
                <li>✓ Custom action plan PDF</li>
                <li>✓ Emergency document templates</li>
                <li>✓ No subscription, no auto-renew</li>
              </ul>
              <Button asChild className="mt-3 gap-2 rounded-full bg-destructive font-semibold text-destructive-foreground hover:bg-destructive/90">
                <Link to="/crisis-pack">See Crisis Pack <ArrowRight className="size-4" /></Link>
              </Button>
            </article>
            <article className="flex h-full flex-col gap-3 rounded-3xl border-2 border-primary/40 bg-primary-soft p-6 shadow-pop">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                Family+ · ₹1,999/mo
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">When you want a coach in your corner</h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                For the slow, ongoing slips — not just the loud crises. Same coach every week,
                cancel anytime.
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
                <li>✓ Same coach every week</li>
                <li>✓ Weekly 15-min check-in call</li>
                <li>✓ Trend Radar push alerts</li>
                <li>✓ Cancel anytime, 7-day refund</li>
              </ul>
              <Button asChild variant="outline" className="mt-3 gap-2 rounded-full border-2 font-semibold">
                <Link to="/plans">See Family+ <ArrowRight className="size-4" /></Link>
              </Button>
            </article>
          </div>
        </div>
      </section>

      <CoachProfiles bgClassName="bg-card" />

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Compare"
            eyebrowTone="berry"
            title={<>Side-by-side <span className="text-brand-gradient">comparison</span></>}
            description="Every feature, every tier."
          />
          <div className="mt-10">
            <PlanComparisonTable />
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" className="gap-2 rounded-full">
              <Link to="/plans">See all plans <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
