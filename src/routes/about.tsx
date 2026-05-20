import { createFileRoute, Link } from "@tanstack/react-router";
import {
  GraduationCap,
  Users,
  Smartphone,
  UtensilsCrossed,
  ShieldCheck,
  Sparkles,
  Brain,
  Heart,
  Activity,
  Linkedin,
  Twitter,
  Mail,
} from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About HLTYBeings — Raising a brain-strong generation" },
      {
        name: "description",
        content:
          "HLTYBeings is a parent-led movement to raise brain-strong kids in a screen-filled world. Rooted in neuroscience, built for Indian families, executed on WhatsApp.",
      },
      { property: "og:title", content: "About HLTYBeings — Raising a brain-strong generation" },
      {
        property: "og:description",
        content:
          "No fear. No shame. Just biology — translated for parents who are tired of fighting the same battles every evening.",
      },
    ],
  }),
  component: AboutPage,
});

const PROBLEMS = [
  {
    icon: Brain,
    title: "The screen-loop is biological",
    desc: "Endless scroll hijacks dopamine — willpower talks alone don't fix a brain stuck in a feedback loop.",
    tone: "primary",
  },
  {
    icon: Heart,
    title: "Western advice misses India",
    desc: "Joint families, tuition pressure, shared phones, kitchen culture — Pinterest playbooks weren't built for this.",
    tone: "berry",
  },
  {
    icon: Activity,
    title: "Awareness without action",
    desc: "Documentaries scare. Headlines warn. But Tuesday night still has a screaming kid and a tired parent.",
    tone: "sun",
  },
] as const;

const BELIEFS = [
  "No fear. No shame. Just biology.",
  "Small daily moves beat big resolutions.",
  "Built for Indian kitchens, joint families, tuition schedules.",
  "Action beats awareness — every single time.",
  "Parents are the system. We just hand you the playbook.",
];

const INDIA_POINTS = [
  { icon: GraduationCap, title: "Tuition-heavy schedules", desc: "Plans built around real school + tuition load, not idealised free time.", tone: "sun", emoji: "📚" },
  { icon: Users, title: "Joint family dynamics", desc: "Account for grandparents, cousins and household-wide screen norms.", tone: "primary", emoji: "👨‍👩‍👧‍👦" },
  { icon: Smartphone, title: "Early phone exposure", desc: "Address shared devices, YouTube autoplay and gaming peer pressure.", tone: "berry", emoji: "📱" },
  { icon: UtensilsCrossed, title: "Indian food habits", desc: "Indian-kitchen-friendly nutrition guidance — not Western meal templates.", tone: "mint", emoji: "🍛" },
] as const;

const TONE_BG: Record<string, string> = {
  sun: "bg-sun text-sun-foreground",
  primary: "bg-primary-soft text-primary",
  berry: "bg-berry/15 text-berry",
  mint: "bg-mint text-mint-foreground",
};

function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* HERO — manifesto */}
      <section className="relative bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[6%] top-16 size-20 blob-1 bg-mint/60 animate-float" />
          <div className="absolute right-[8%] top-24 size-16 blob-2 bg-sky/70 animate-float-slow" />
          <div className="absolute bottom-12 left-[40%] size-12 blob-1 bg-berry/40 animate-float" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-28">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-berry/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-berry">
            <span className="size-1.5 rounded-full bg-current" /> Our Mission
          </span>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Raising a <span className="text-brand-gradient">brain-strong</span> generation.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
            The world handed our kids a dopamine machine. India's parents deserve more than slogans —
            they deserve a system that actually works at 9pm on a school night.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2 text-xs font-bold uppercase tracking-wider">
            <span className="rounded-full bg-card px-3 py-1.5 text-foreground shadow-sm">🧠 Neuroscience-rooted</span>
            <span className="rounded-full bg-card px-3 py-1.5 text-foreground shadow-sm">🩺 Pediatrician-reviewed</span>
            <span className="rounded-full bg-card px-3 py-1.5 text-foreground shadow-sm">🌍 WHO-aligned</span>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link to="/kits">Start with a Kit →</Link>
            </Button>
            <WhatsAppButton label="Talk on WhatsApp" />
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="The Problem"
            eyebrowTone="berry"
            title={<>Three things <span className="text-brand-gradient">no one tells you</span></>}
            description="Why the same evening battle repeats — and why willpower isn't the fix."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROBLEMS.map(({ icon: Icon, title, desc, tone }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="h-full rounded-3xl border-2 border-border/60 bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop">
                  <span className={`grid size-14 place-items-center rounded-2xl ${TONE_BG[tone]} shadow-sm`}>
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

      {/* OUR STORY */}
      <section className="bg-mesh-soft">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              Our Story
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Why <span className="text-brand-gradient">HLTYBeings</span> exists
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
              <p>
                We started HLTYBeings because every Indian parent we knew was fighting the same
                evening battle — screens, sleep, snacks, meltdowns. The advice they were getting
                was Western, fear-based, or impossibly perfect.
              </p>
              <p>
                So we built something different: a system rooted in pediatric neuroscience,
                translated for the realities of Indian homes — joint families, tuition schedules,
                shared phones, grandparents, and food made in our kitchens, not Pinterest ones.
              </p>
              <p>
                Today HLTYBeings is a movement of parents, coaches and clinicians proving one
                thing every week: <strong className="text-foreground">small daily moves, done together, change childhoods.</strong>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE BELIEVE — manifesto */}
      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="The Manifesto"
            eyebrowTone="sun"
            title={<>What we <span className="text-brand-gradient">believe</span></>}
          />
          <ul className="mt-12 space-y-3">
            {BELIEFS.map((belief, i) => (
              <Reveal key={belief} delay={i * 60}>
                <li className="group flex items-start gap-4 rounded-2xl border-2 border-border/60 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-pop sm:p-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground font-display text-lg font-bold shadow-sm">
                    {i + 1}
                  </span>
                  <p className="font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                    {belief}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* MEET THE FOUNDER */}
      <section className="bg-mesh-soft">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border-2 border-border/60 bg-card shadow-pop">
              <div className="grid gap-0 md:grid-cols-[20rem_1fr]">
                <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-primary/25 via-mint/25 to-sky/25 p-10 md:p-12">
                  <div className="grid size-44 place-items-center rounded-3xl bg-card text-7xl shadow-pop">
                    ✍️
                  </div>
                  <p className="mt-5 text-center font-display text-2xl font-bold leading-tight text-foreground">
                    A letter from<br />the Founder
                  </p>
                  <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Photo coming soon
                  </span>
                </div>
                <div className="p-8 sm:p-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-berry/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-berry">
                    Meet the Founder
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Suraj Prasad
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-muted-foreground">
                    Founder · HLTYBeings
                  </p>

                  <p className="mt-6 font-display text-base font-semibold text-foreground/90">
                    Dear parent,
                  </p>

                  <blockquote className="mt-4 border-l-4 border-primary pl-4 font-display text-xl italic leading-snug text-foreground sm:text-2xl">
                    “The world is designed to make us sick. The world is designed to keep you fat.”
                  </blockquote>

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">
                    <p>
                      That might sound dramatic, but look closely and it becomes hard to ignore.
                      Our cities encourage sitting. Our food is engineered to be irresistible.
                      Our technology keeps us staring at screens for hours.
                    </p>
                    <p>
                      <strong className="text-foreground">I weighed 130 kilograms at my heaviest.</strong> I knew everything I was supposed to do.
                      Eat better. Move more. Sleep properly. None of it was new information. But
                      knowing something and actually living it — those are completely different things.
                    </p>
                    <p>
                      That gap between knowing and doing is what I kept thinking about. If it's
                      this hard for an adult who understands the problem, what chance do our kids
                      have? They're growing up in the most distraction-filled, ultra-processed,
                      sit-still-and-stare-at-a-screen environment in human history. And our answer
                      to that is usually <em>“eat your vegetables.”</em>
                    </p>
                    <p className="font-display text-lg font-bold text-foreground">
                      We treat health like homework.
                    </p>
                    <p>
                      I started HLTYBeings because I believe we can do better. Not with lectures.
                      Not with rules. But with stories, play, and experiences that make healthy
                      feel like the obvious, natural, fun choice — so by the time a child grows
                      up, good habits aren't a discipline. They're just who they are.
                    </p>
                    <p>
                      My own journey isn't finished. I'm in my 90s now, working toward the 80s.
                      That unfinished road is exactly why this matters to me.
                    </p>
                    <p>
                      If adults fight this hard to stay healthy, the least we can do is build a
                      world where children never have to fight that same battle uphill.
                    </p>
                    <p className="font-display text-lg font-bold text-foreground">
                      That's what we're building. Welcome to the playground.
                    </p>
                  </div>

                  <div className="mt-7 border-t border-border/60 pt-5">
                    <p className="text-sm text-muted-foreground">Warmly,</p>
                    <p className="mt-1 font-display text-2xl font-bold text-foreground">
                      Suraj Prasad
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border transition-colors hover:bg-accent/60"
                    >
                      <Linkedin className="size-3.5" /> LinkedIn
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border transition-colors hover:bg-accent/60"
                    >
                      <Twitter className="size-3.5" /> X / Twitter
                    </a>
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border transition-colors hover:bg-accent/60"
                    >
                      <Mail className="size-3.5" /> Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY INDIA-FIRST */}
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="Why India-first"
            eyebrowTone="mint"
            title={<>Built for <span className="text-brand-gradient">Indian families</span></>}
            description="We don't translate Western advice. We design for the homes our kids actually live in."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {INDIA_POINTS.map(({ icon: Icon, title, desc, tone, emoji }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl border-2 border-border/60 bg-background p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop sm:p-7">
                  <span className="absolute right-5 top-5 text-3xl opacity-40 transition-opacity group-hover:opacity-100">
                    {emoji}
                  </span>
                  <div className="flex gap-4">
                    <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${TONE_BG[tone]} shadow-sm transition-transform group-hover:rotate-[-6deg]`}>
                      <Icon className="size-6" strokeWidth={2.2} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECHSAFE */}
      <section className="bg-mesh-soft">
        <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-primary/20 bg-gradient-to-br from-sun/40 via-card to-mint/40 p-8 shadow-pop sm:p-12">
              <div className="absolute -right-12 -top-12 size-44 blob-1 bg-primary/15" aria-hidden="true" />
              <div className="absolute -bottom-10 -left-8 size-36 blob-2 bg-berry/15" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                    <ShieldCheck className="size-6" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                    <Sparkles className="size-3.5" /> TechSafe Coalition
                  </span>
                </div>
                <h2 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Aligned with global <span className="text-brand-gradient">child safety efforts</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-foreground/80 sm:text-lg">
                  HLTYBeings supports safer digital environments by helping parents take daily action
                  at home. While the wider coalition raises awareness, we focus on the missing piece —
                  execution.
                </p>
                <p className="mt-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
                  Together, awareness and action create real change for children growing up online. 🌱
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="relative overflow-hidden bg-card">
        <div className="absolute inset-0 bg-confetti opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Want to <span className="text-brand-gradient">partner</span> with us?
            </h2>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Schools, clinicians and coalitions are welcome — let's build healthier digital
              habits together.
            </p>
            <div className="mt-9 flex justify-center">
              <WhatsAppButton label="Reach us on WhatsApp" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
