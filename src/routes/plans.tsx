import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Shield, Sparkles, Wand2, ShieldAlert, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PlanCard } from "@/components/sales/PlanCard";
import { PlanComparisonTable } from "@/components/sales/PlanComparisonTable";
import { PLANS, getPlan, CRISIS_PACK, formatCrisisPackPrice } from "@/data/plans";
import { buyPlanLink, buyPlanForLink, crisisPackLink } from "@/lib/links";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useVisitorPrefs, recommendedPlanId, clearVisitorPrefs } from "@/lib/visitor-prefs";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { CoachProfiles } from "@/components/site/CoachProfiles";
import { RoadmapSection } from "@/components/site/RoadmapSection";
import { TrustedByStrip } from "@/components/site/TrustedByStrip";
import { FreeStarterScript } from "@/components/site/FreeStarterScript";
import { PillarRow } from "@/components/plans/PillarRow";
import { MonthlyCalendar } from "@/components/plans/MonthlyCalendar";
import { FomoStrip } from "@/components/plans/FomoStrip";
import { toast } from "sonner";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans & Pricing — HLTYBeings family safety subscription" },
      {
        name: "description",
        content:
          "Free awareness, paid coaching. Family ₹499/mo, Family+ ₹1,999/mo with 1:1 parent coach, or Annual Saver ₹17,990/yr. WhatsApp checkout.",
      },
      { property: "og:title", content: "HLTYBeings Plans — pick your family safety tier" },
      {
        property: "og:description",
        content:
          "5 pillars · monthly calendar of value · Family+ at ₹1,999/mo with 1:1 coaching. Cancel anytime.",
      },
    ],
  }),
  component: PlansPage,
});

function PlansPage() {
  const prefs = useVisitorPrefs();
  const hasPrefs = !!(prefs.childAge || (prefs.concerns && prefs.concerns.length));
  const recId = hasPrefs ? recommendedPlanId(prefs) : null;
  const recPlan = recId ? getPlan(recId) : null;
  const personalContext = hasPrefs
    ? [
        prefs.childAge ? `${prefs.childAge}-year-old` : null,
        prefs.riskBand ? `${prefs.riskBand} risk band` : null,
        prefs.concerns?.length ? `concerns: ${prefs.concerns.slice(0, 3).join(", ")}` : null,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return (
    <div className="overflow-hidden">
      {hasPrefs && recPlan && (
        <section className="border-b border-primary/10 bg-primary-soft/60">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Wand2 className="size-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Personalised for you
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Based on your scan, we recommend{" "}
                  <span className="text-primary">{recPlan.name}</span>
                  {prefs.riskScore !== undefined ? ` (score ${prefs.riskScore}/100)` : ""}.
                </p>
                {personalContext && (
                  <p className="mt-0.5 text-xs text-muted-foreground">{personalContext}</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={buyPlanForLink(recPlan.id, personalContext || "personalised coaching")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" /> Start {recPlan.name} on WhatsApp
              </a>
              {(prefs.childAge || prefs.riskBand) && (
                <div
                  className="flex flex-wrap items-center gap-1.5 rounded-full border border-primary/20 bg-card/70 px-3 py-1.5 text-xs font-semibold text-muted-foreground"
                  aria-label="Your saved details"
                >
                  <span className="text-muted-foreground/80">Saved:</span>
                  {prefs.childAge && (
                    <span className="rounded-full bg-primary-soft px-2 py-0.5 text-primary">
                      Age {prefs.childAge}
                    </span>
                  )}
                  {prefs.riskBand && (
                    <span
                      className={
                        "rounded-full px-2 py-0.5 " +
                        (prefs.riskBand === "Red"
                          ? "bg-destructive/10 text-destructive"
                          : prefs.riskBand === "Amber"
                            ? "bg-sun/30 text-foreground"
                            : "bg-mint/40 text-foreground")
                      }
                    >
                      {prefs.riskBand} band
                      {prefs.riskScore !== undefined ? ` · ${prefs.riskScore}` : ""}
                    </span>
                  )}
                </div>
              )}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground"
                  >
                    Clear saved preferences
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Clear saved preferences?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This removes your saved child age, concerns and risk-scan results from this
                      browser. Your personalised recommendation will reset to generic plans. You
                      can always run the AI Risk Scan again.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep my preferences</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => {
                        clearVisitorPrefs();
                        toast.success("Saved preferences cleared", {
                          description: "Recommendations reset to generic plans.",
                        });
                      }}
                    >
                      Yes, clear them
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </section>
      )}

      <section className="relative bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[8%] top-20 size-16 blob-1 bg-mint/60 animate-float" />
          <div className="absolute right-[10%] top-28 size-20 blob-2 bg-sun/70 animate-float-slow" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-card/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              <Sparkles className="size-3.5" /> Plans
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
              Awareness is free. <br className="hidden sm:block" />
              <span className="text-brand-gradient">Action plans</span> are personal.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Pick the support level your family needs. Cancel anytime — no contracts, no platform lock-in.
              Checkout happens on WhatsApp so you can ask questions first.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-primary">
                What you get every month — 5 pillars
              </p>
              <PillarRow />
            </div>
          </Reveal>
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* CRISIS PACK — featured one-time SKU above subscriptions */}
      <section className="bg-card pt-14 sm:pt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <article className="overflow-hidden rounded-3xl border-2 border-destructive/30 bg-gradient-to-br from-berry/10 via-card to-card p-6 shadow-pop sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-destructive">
                    <ShieldAlert className="size-3.5" /> One-time · No subscription
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {CRISIS_PACK.emoji} {CRISIS_PACK.name} — <span className="text-destructive">{formatCrisisPackPrice()}</span>
                  </h2>
                  <p className="mt-2 text-base leading-snug text-muted-foreground">
                    {CRISIS_PACK.tagline}
                  </p>
                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {CRISIS_PACK.includes.slice(0, 4).map((line) => (
                      <li key={line} className="flex items-start gap-2 text-sm text-foreground/85">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-destructive" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex shrink-0 flex-col gap-2 lg:items-end">
                  <a
                    href={crisisPackLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-destructive px-6 py-3 text-sm font-bold text-destructive-foreground shadow-lg transition hover:-translate-y-0.5"
                  >
                    <MessageCircle className="size-4" /> {CRISIS_PACK.ctaText}
                  </a>
                  <Link
                    to="/crisis-pack"
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline"
                  >
                    See full details →
                  </Link>
                </div>
              </div>
            </article>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Or pick an ongoing subscription below — Family, Family+ or Annual Saver.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PLAN CARDS */}
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 60}>
                <PlanCard plan={plan}>
                  {plan.id === "free" ? (
                    <Button asChild variant="outline" className="w-full gap-2 rounded-full border-2 font-semibold">
                      <a href="#starter-script">{plan.ctaText} <ArrowRight className="size-4" /></a>
                    </Button>
                  ) : (
                    <a
                      href={buyPlanLink(plan.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
                    >
                      <MessageCircle className="size-4" /> {plan.ctaText}
                    </a>
                  )}
                </PlanCard>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            ⚡ All paid plans include a no-questions-asked 7-day refund. Pay only after the first WhatsApp conversation.
          </p>
        </div>
      </section>

      {/* MONTHLY CALENDAR — visualises the recurring value drops */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Every month"
            eyebrowTone="primary"
            title={<>A predictable <span className="text-brand-gradient">monthly rhythm</span></>}
            description="No more guessing what you get for your money. Every drop, on a schedule you can plan around."
          />
          <div className="mt-10">
            <MonthlyCalendar />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <TrustedByStrip bgClassName="bg-card" />

      {/* 30-DAY ROADMAP */}
      <RoadmapSection bgClassName="bg-card" />

      {/* COMPARISON */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Compare"
            eyebrowTone="primary"
            title={<>What's in <span className="text-brand-gradient">each tier</span></>}
            description="Same content. Different depth of support."
          />
          <div className="mt-10">
            <PlanComparisonTable />
          </div>
        </div>
      </section>

      {/* COACHES */}
      <CoachProfiles bgClassName="bg-card" />

      {/* TESTIMONIALS */}
      <TestimonialsSection bgClassName="bg-background" />

      {/* FREE STARTER SCRIPT — lead magnet anchor for Free tier CTA */}
      <div id="starter-script">
        <FreeStarterScript />
      </div>

      {/* FOMO close strip */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <FomoStrip />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="FAQ"
            eyebrowTone="mint"
            title={<>Common <span className="text-brand-gradient">questions</span></>}
            description="Real answers. Skip them and ask us on WhatsApp anytime."
          />
          <div className="mt-10 space-y-3">
            {FAQ.map((item, i) => (
              <Reveal key={item.q} delay={i * 30}>
                <details className="group rounded-2xl border-2 border-border/60 bg-background p-5 shadow-pop">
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

      {/* CTA */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Shield className="size-3.5" /> Still unsure?
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Try the <span className="text-brand-gradient">free 5-minute plan</span>.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Tell us your child's age + biggest worry. We'll send back what to do tonight, free.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={buyPlanLink("family")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" /> Start Family on WhatsApp
              </a>
              <Button asChild variant="outline" size="lg" className="gap-2 rounded-full border-2 font-semibold">
                <Link to="/why-upgrade">Why upgrade? <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

const FAQ = [
  {
    q: "How does payment actually work?",
    a: "We use WhatsApp checkout for now — tap any plan button, send the pre-filled message, and our team confirms enrolment + sends a payment link (UPI, card, or net-banking). No public card form yet, by design — most parents prefer talking to a human first.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel from WhatsApp anytime — we'll prorate the current month and refund the rest, no questions asked.",
  },
  {
    q: "What's the difference between Family and Family+?",
    a: "Family gives you the full content library + WhatsApp Q&A within a day. Family+ adds a dedicated 1:1 parent coach, a weekly 15-min call, and same-day priority replies — useful when you're in the middle of a real situation.",
  },
  {
    q: "Is the Awareness Hub really free forever?",
    a: "Yes. Challenges, dangers, symptoms, age map, platforms, talk scripts — all free, always. Paid plans add personalisation, depth and human support.",
  },
  {
    q: "Do you do schools / bulk plans?",
    a: "Yes — message us on WhatsApp and we'll set up a school or community plan with custom pricing.",
  },
  {
    q: "Is my data safe?",
    a: "We don't track individual children. Plans live in your WhatsApp thread; assessments and streaks live only in your browser.",
  },
];
