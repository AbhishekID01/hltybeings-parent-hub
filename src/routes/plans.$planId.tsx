import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { PlanCard } from "@/components/sales/PlanCard";
import { PLANS, type Plan, type PlanId, getPlan } from "@/data/plans";
import { buyPlanLink } from "@/lib/links";

const VALID_IDS: PlanId[] = PLANS.map((p) => p.id);

export const Route = createFileRoute("/plans/$planId")({
  loader: ({ params }): { plan: Plan } => {
    if (!VALID_IDS.includes(params.planId as PlanId)) throw notFound();
    return { plan: getPlan(params.planId as PlanId) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.plan.name} plan — HLTYBeings` },
      {
        name: "description",
        content: `${loaderData?.plan.tagline} — ${loaderData?.plan.bestFor}`,
      },
      { property: "og:title", content: `HLTYBeings ${loaderData?.plan.name} plan` },
      { property: "og:description", content: loaderData?.plan.bestFor ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-md p-12 text-center">
      <h1 className="font-display text-3xl font-bold">Plan not found</h1>
      <p className="mt-2 text-muted-foreground">That plan ID doesn't exist.</p>
      <Button asChild className="mt-6 rounded-full"><Link to="/plans">See all plans</Link></Button>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-md p-12 text-center">
      <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: PlanDetailPage,
});

function PlanDetailPage() {
  const { plan } = Route.useLoaderData();

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <Link
              to="/plans"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
            >
              ← All plans
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-5xl">{plan.emoji}</span>
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {plan.name}
              </h1>
            </div>
            <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{plan.tagline}</p>
            <p className="mt-4 max-w-2xl text-base text-foreground/80">{plan.bestFor}</p>
          </Reveal>
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="font-display text-2xl font-bold text-foreground">What's included</h2>
            <ul className="mt-6 space-y-3">
              {plan.features.map((f: string) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border-2 border-border/50 bg-background p-4">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  <p className="text-sm font-semibold text-foreground">{f}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-3xl border-2 border-primary/30 bg-primary-soft p-6">
              <ShieldCheck className="size-6 text-primary" />
              <h3 className="mt-3 font-display text-lg font-bold text-foreground">7-day refund, no questions</h3>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                Pay only after your first WhatsApp conversation with us. If the plan isn't right, we refund the rest of the month.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <PlanCard plan={plan} compact={false}>
                {plan.id === "free" ? (
                  <Button asChild className="w-full gap-2 rounded-full">
                    <Link to="/awareness">{plan.ctaText} <ArrowRight className="size-4" /></Link>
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
