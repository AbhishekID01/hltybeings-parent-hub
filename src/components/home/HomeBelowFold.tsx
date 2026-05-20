import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Heart,
  ListChecks,
  Shield,
  Smartphone,
  Sparkles,
  Sun,
  Salad,
  ClipboardList,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import kidsWhatsapp from "@/assets/kids-whatsapp.webp";

const TONE_BG: Record<string, string> = {
  primary: "bg-primary-soft text-primary",
  berry: "bg-berry/15 text-berry",
  sky: "bg-sky text-sky-foreground",
  sun: "bg-sun text-sun-foreground",
  mint: "bg-mint text-mint-foreground",
};

const SYSTEM = [
  { icon: Shield, title: "Responsible Gaming Control", desc: "Time limits, breaks and gradual reduction plans that actually stick.", tone: "primary" },
  { icon: Smartphone, title: "Tech Misuse Management", desc: "Identify risky patterns and replace them with healthier defaults.", tone: "berry" },
  { icon: ClipboardList, title: "Daily Routine Builder", desc: "Age-aware routines covering school, study, play, meals and sleep.", tone: "sky" },
  { icon: Activity, title: "Movement Integration", desc: "Built-in outdoor and physical activity blocks to balance screen time.", tone: "mint" },
  { icon: Salad, title: "Nutrition Support", desc: "Simple eating habits parents can implement without arguments.", tone: "sun" },
  { icon: ListChecks, title: "Parent Action Plans", desc: "Step-by-step weekly plans — what to do today, this week, this month.", tone: "primary" },
] as const;

/**
 * All below-the-fold home page sections. Lazy-loaded from index.tsx so the
 * initial route chunk only contains hero + immediately visible content.
 */
export default function HomeBelowFold() {
  return (
    <>
      {/* RESOURCE BANK SPOTLIGHT */}
      <section className="relative bg-card">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
          <SectionHeading
            eyebrow="Resource Bank"
            eyebrowTone="primary"
            title={<>40+ ready <span className="text-brand-gradient">resources</span></>}
            description="Hooks, quick fixes, action cards, checklists, parent scripts and research — organised by what's broken at home."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { emoji: "🎬", title: "Hook reels", desc: "5–8s attention-grabbers", tone: "from-berry/15 to-card" },
              { emoji: "⚡", title: "Quick fixes", desc: "10–15s tonight-only fixes", tone: "from-sun/60 to-card" },
              { emoji: "🃏", title: "Action cards", desc: "Printable family agreements", tone: "from-mint/60 to-card" },
              { emoji: "✅", title: "Checklists", desc: "Step-by-step plans", tone: "from-sky/50 to-card" },
            ].map((t, i) => (
              <Reveal key={t.title} delay={i * 60}>
                <div className={`flex h-full flex-col rounded-3xl border-2 border-border/60 bg-gradient-to-br ${t.tone} p-6 shadow-pop`}>
                  <span className="text-4xl">{t.emoji}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{t.title}</h3>
                  <p className="mt-1 text-sm text-foreground/75">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" className="gap-2 rounded-full font-semibold">
              <Link to="/library">Open the Resource Bank <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* AWARENESS HUB SPOTLIGHT */}
      <section className="relative bg-mesh-soft">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
          <SectionHeading
            eyebrow="Awareness Hub"
            eyebrowTone="berry"
            title={<>Know what's <span className="text-brand-gradient">out there</span></>}
            description="An ever-growing first-party knowledge base. Spot the signs, find the words, take the next step."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                to: "/awareness/challenges" as const,
                emoji: "🚨",
                title: "Trending challenges",
                desc: "Blackout, Chroming, Galaxy Gas — full risk profile + emergency action.",
                tone: "from-risk-5/15 to-card",
              },
              {
                to: "/awareness/symptoms" as const,
                emoji: "🔎",
                title: "Symptom lookup",
                desc: "You noticed something. Find what it could be — fast.",
                tone: "from-risk-3/25 to-card",
              },
              {
                to: "/awareness/talks" as const,
                emoji: "💬",
                title: "Talk scripts",
                desc: "Opening lines for first phone, gaming and tough chats.",
                tone: "from-sky/50 to-card",
              },
            ].map((tool, i) => (
              <Reveal key={tool.to} delay={i * 60}>
                <Link
                  to={tool.to}
                  className={`group flex h-full flex-col rounded-3xl border-2 border-border/60 bg-gradient-to-br ${tool.tone} p-6 shadow-pop transition-all hover:-translate-y-1 hover:rotate-[-1deg] hover:border-primary/40`}
                >
                  <span className="text-5xl drop-shadow-sm transition-transform group-hover:rotate-[-6deg] group-hover:scale-110">
                    {tool.emoji}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{tool.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/75">{tool.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    Open <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild variant="outline" size="lg" className="gap-2 rounded-full border-2 font-semibold">
              <Link to="/awareness">Open the Awareness Hub <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* SYSTEM PILLARS */}
      <section className="relative bg-card">
        <div className="absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
          <SectionHeading
            eyebrow="The System"
            eyebrowTone="sun"
            title={<>Six pillars. <span className="text-brand-gradient">One happy home.</span></>}
            description="Gaming, routine, movement, nutrition — all working together."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SYSTEM.map(({ icon: Icon, title, desc, tone }, i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="group h-full rounded-3xl border-2 border-border/60 bg-background p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop">
                  <span className={`inline-grid size-14 place-items-center rounded-2xl ${TONE_BG[tone]} shadow-sm transition-transform group-hover:rotate-[-6deg] group-hover:scale-110`}>
                    <Icon className="size-6" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button asChild variant="outline" size="lg" className="gap-2 rounded-full border-2 font-semibold">
              <Link to="/system">See how it works <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* WHATSAPP BAND */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-primary/20 bg-gradient-to-br from-sun via-card to-mint p-8 shadow-pop sm:p-14">
              <div className="pointer-events-none absolute -left-12 -top-12 size-44 blob-1 bg-primary/90" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-16 -right-10 size-52 blob-2 bg-berry/15" aria-hidden="true" />
              <div className="pointer-events-none absolute right-12 top-8 animate-wiggle" aria-hidden="true">
                <Sun className="size-7 text-sun-foreground" />
              </div>

              <div className="relative grid items-center gap-10 lg:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                    💬 On WhatsApp
                  </span>
                  <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                    Get a plan in <span className="text-brand-gradient">3 minutes</span>.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
                    Answer a few simple questions. We'll send back daily limits, routine tweaks
                    and what to do tonight.
                  </p>
                  <div className="mt-7">
                    <WhatsAppButton label="Start on WhatsApp" />
                  </div>
                </div>
                <div className="relative">
                  <img
                    src={kidsWhatsapp}
                    alt="Parent and child smiling at a phone"
                    width={1024}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="absolute -left-6 -top-10 z-10 hidden size-28 rotate-[-8deg] animate-float sm:block"
                  />
                  <ChatPreview />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-card">
        <div className="absolute inset-0 bg-confetti opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 sm:py-28">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Heart className="size-3.5 fill-current" /> Let's begin
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Build healthier habits, <br className="hidden sm:block" />
              <span className="text-brand-gradient">starting today.</span>
            </h2>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Join parents using HLTYBeings to bring routine, balance and calm back home.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton label="Try WhatsApp Bot" />
              <Button asChild size="lg" variant="outline" className="gap-2 rounded-full border-2 font-semibold">
                <Link to="/plans">See family plans <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ChatPreview() {
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="absolute -inset-2 -z-10 rounded-[1.75rem] bg-gradient-to-br from-primary/20 to-mint/40 blur-xl" aria-hidden="true" />
      <div className="rounded-3xl border-2 border-border/60 bg-card p-4 shadow-pop">
        <div className="mb-3 flex items-center gap-2 border-b border-border/40 pb-2">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-bold">H</span>
          <div>
            <p className="text-xs font-bold text-foreground">HLTYBeings</p>
            <p className="text-[10px] text-mint-foreground">● online</p>
          </div>
        </div>
        <div className="space-y-2">
          <Bubble side="left">Hi! 👋 How old is your child?</Bubble>
          <Bubble side="right">12 years. Gaming 5+ hrs/day 😩</Bubble>
          <Bubble side="left">
            Got it! Here's a 7-day plan: cap at 2 hrs/day, 30 min outdoor play, no screens after 9 PM. Daily reminders? ✨
          </Bubble>
          <Bubble side="right">Yes please! 🙌</Bubble>
        </div>
      </div>
    </div>
  );
}

function Bubble({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  const isRight = side === "right";
  return (
    <div className={`flex ${isRight ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
          isRight
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm bg-muted text-foreground"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
