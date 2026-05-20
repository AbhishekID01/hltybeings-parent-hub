import { createFileRoute } from "@tanstack/react-router";
import { RelatedResources } from "@/components/resources/RelatedResources";
import {
  Shield,
  Smartphone,
  ClipboardList,
  Activity,
  Salad,
  ListChecks,
  Check,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/system")({
  head: () => ({
    meta: [
      { title: "Core System — HLTYBeings Responsible Gaming & Tech Use" },
      {
        name: "description",
        content:
          "Six pillars of the HLTYBeings parent system: gaming control, tech misuse, routines, movement, nutrition, and weekly action plans.",
      },
      { property: "og:title", content: "Core System — HLTYBeings Responsible Gaming & Tech Use" },
      {
        property: "og:description",
        content:
          "See how HLTYBeings turns problems like 'gaming 5+ hours' into a clear, daily plan parents can act on tonight.",
      },
    ],
  }),
  component: SystemPage,
});

const PILLARS = [
  { icon: Shield, title: "Responsible Gaming Control", desc: "Daily limits, scheduled breaks and gradual-reduction plans tuned to your child's age.", tone: "primary", emoji: "🎮" },
  { icon: Smartphone, title: "Tech Misuse Management", desc: "Identify risky usage patterns (late-night scrolling, hidden apps) and reset boundaries.", tone: "berry", emoji: "📱" },
  { icon: ClipboardList, title: "Daily Routine Builder", desc: "Age-appropriate routines balancing school, study, play, meals and sleep.", tone: "sky", emoji: "📅" },
  { icon: Activity, title: "Movement Integration", desc: "Built-in outdoor / physical activity blocks that replace excess screen time.", tone: "mint", emoji: "🏃" },
  { icon: Salad, title: "Nutrition Support", desc: "Simple, India-friendly food habits — what to add, what to limit, and when.", tone: "sun", emoji: "🥗" },
  { icon: ListChecks, title: "Parent Action Plans", desc: "What to do today, this week and this month — with weekly check-ins.", tone: "primary", emoji: "✨" },
] as const;

const TONE_BG: Record<string, string> = {
  primary: "bg-primary-soft text-primary",
  berry: "bg-berry/15 text-berry",
  sky: "bg-sky text-sky-foreground",
  sun: "bg-sun text-sun-foreground",
  mint: "bg-mint text-mint-foreground",
};

function SystemPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[8%] top-12 size-16 blob-1 bg-mint/60 animate-float" />
          <div className="absolute right-[10%] top-16 size-14 blob-2 bg-sun/70 animate-float-slow" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="Core System"
            eyebrowTone="sun"
            title={<>What HLTYBeings <span className="text-brand-gradient">provides</span></>}
            description="A complete, action-first system covering gaming, tech use, routine, movement and nutrition — designed for real homes."
          />
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, desc, tone, emoji }, i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="group relative h-full overflow-hidden rounded-3xl border-2 border-border/60 bg-background p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop">
                  <span className="absolute right-4 top-4 text-2xl opacity-30 transition-opacity group-hover:opacity-100">
                    {emoji}
                  </span>
                  <span className={`inline-grid size-14 place-items-center rounded-2xl ${TONE_BG[tone]} shadow-sm transition-transform group-hover:rotate-[-6deg] group-hover:scale-110`}>
                    <Icon className="size-6" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE OUTPUT */}
      <section className="relative bg-mesh-soft">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-28">
          <SectionHeading
            eyebrow="Sample Output"
            eyebrowTone="mint"
            title={<>Tell us. Get a <span className="text-brand-gradient">real plan.</span></>}
            description="Share a few details about your child. Get back a do-tonight action plan."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border-2 border-border/60 bg-card p-7 shadow-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary-foreground">
                  📥 Input
                </span>
                <dl className="mt-5 space-y-3.5">
                  <Row label="Child Age" value="12" />
                  <Row label="Issue" value="Gaming 5+ hrs / day" />
                  <Row label="School load" value="Heavy (tuition 4 days)" />
                  <Row label="Sleep" value="Sleeps after 11 PM" />
                </dl>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative h-full overflow-hidden rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-sun/60 via-card to-mint/50 p-7 shadow-pop">
                <div className="absolute -right-8 -top-8 size-32 blob-1 bg-primary/15" aria-hidden="true" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                    <Sparkles className="size-3.5" /> HLTY Plan
                  </span>
                  <ul className="mt-5 space-y-3.5">
                    <Item title="Limit" body="2 hrs / day on weekdays, 3 hrs on weekends" />
                    <Item title="Action" body="Reduce gradually — 30 min less every 3 days" />
                    <Item title="Routine" body="Add 45 min outdoor play before sunset" />
                    <Item title="Sleep fix" body="No screens after 9 PM, lights down by 10:15" />
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 flex justify-center">
            <WhatsAppButton label="Build my plan on WhatsApp" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-card">
        <div className="absolute inset-0 bg-confetti opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Ready to put a plan <span className="text-brand-gradient">in place?</span>
            </h2>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Start the conversation on WhatsApp — your first plan takes under 3 minutes.
            </p>
            <div className="mt-9 flex justify-center">
              <WhatsAppButton label="Start on WhatsApp" />
            </div>
          </Reveal>
        </div>
      </section>
      <RelatedResources route="/system" />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-border/60 pb-2.5 last:border-0 last:pb-0">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-right text-sm font-bold text-foreground">{value}</dd>
    </div>
  );
}

function Item({ title, body }: { title: string; body: string }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm">
        <Check className="size-4" strokeWidth={3} />
      </span>
      <div>
        <p className="text-sm font-bold text-foreground">{title}</p>
        <p className="text-sm text-foreground/70">{body}</p>
      </div>
    </li>
  );
}
