import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Smartphone,
  Moon,
  Apple,
  CalendarClock,
  Activity,
  ListChecks,
  ArrowRight,
  Sparkles,
  Heart,
  Star,
  MessageCircle,
  Zap,
  Trees,
  Sun,
  HandHeart,
  Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { StreakBadge } from "@/components/site/StreakBadge";
import { TrustedByStrip } from "@/components/site/TrustedByStrip";
import { SectionSkeleton } from "@/components/site/SectionSkeleton";
import { TrustChips } from "@/components/home/TrustChips";
import { SampleWhatsAppCard } from "@/components/home/SampleWhatsAppCard";
import { KitsStrip } from "@/components/home/KitsStrip";
import { StoryCard } from "@/components/stories/StoryCard";
import { POSITIVE_STORIES } from "@/data/positive-stories";
import { FeatureShowcaseTabs } from "@/components/home/FeatureShowcaseTabs";
import { PrimaryWaitlistCTA } from "@/components/home/PrimaryWaitlistCTA";
import { CoachProfiles } from "@/components/site/CoachProfiles";
import kidsFamily from "@/assets/kids-family.webp";
import kidsFamily256 from "@/assets/kids-family-256.webp";
import kidsFamily384 from "@/assets/kids-family-384.webp";
import kidsFamily512 from "@/assets/kids-family-512.webp";
import kidsFamily768 from "@/assets/kids-family-768.webp";

import kidsBalance128 from "@/assets/kids-balance-128.webp";
import kidsBalance192 from "@/assets/kids-balance-192.webp";
import kidsBalance256 from "@/assets/kids-balance-256.webp";
import kidsBalance384 from "@/assets/kids-balance-384.webp";


// Below-the-fold sections live in their own chunks to keep the initial route
// payload small. RoutineBuilderDemo (~390 LoC) and TestimonialsSection both
// render well below the fold on first paint.
const HomeBelowFold = lazy(() => import("@/components/home/HomeBelowFold"));
const RoutineBuilderDemo = lazy(() =>
  import("@/components/home/RoutineBuilderDemo").then((m) => ({
    default: m.RoutineBuilderDemo,
  })),
);
const TestimonialsSection = lazy(() =>
  import("@/components/site/TestimonialsSection").then((m) => ({
    default: m.TestimonialsSection,
  })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HLTYBeings — Help your child grow up brain-strong in a screen-filled world" },
      {
        name: "description",
        content:
          "Built on neuroscience, pediatric research & WHO guidance. No fear, no shame — just the actual biology of dopamine, sleep and screens, translated for tired Indian parents and guided by real coaches.",
      },
      { property: "og:title", content: "HLTYBeings — Brain-strong kids in a screen-filled world" },
      {
        property: "og:description",
        content:
          "Neuroscience-backed parent coaching for gaming, screens and sleep. Real coaches on WhatsApp. No fear, no shame.",
      },
    ],
  }),
  component: HomePage,
});

const PROBLEMS = [
  { icon: Gamepad2, title: "Excessive gaming", tone: "primary", emoji: "🎮" },
  { icon: Smartphone, title: "Screen addiction", tone: "berry", emoji: "📱" },
  { icon: Moon, title: "Sleep disruption", tone: "sky", emoji: "🌙" },
  { icon: Apple, title: "Poor eating habits", tone: "sun", emoji: "🍎" },
  { icon: CalendarClock, title: "Lack of routine", tone: "mint", emoji: "⏰" },
] as const;

const TONE_BG: Record<string, string> = {
  primary: "bg-teal-50 text-teal-700",
  berry: "bg-rose-50 text-rose-700",
  sky: "bg-sky-50 text-sky-700",
  sun: "bg-orange-50 text-orange-700",
  mint: "bg-emerald-50 text-emerald-700",
};

// Animation Variants
const ambientFloat = {
  animate: {
    y: [0, -15, 0],
    x: [0, 10, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" }
  }
};

const gentleHover = {
  rest: { y: 0, boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)" },
  hover: { 
    y: -4, 
    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.01)",
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

const storyCardHover = {
  rest: { 
    y: 0, 
    boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.03), 0 0 3px rgba(0,0,0,0.02)" 
  },
  hover: { 
    y: -8, 
    boxShadow: "0 25px 40px -10px rgba(4, 120, 87, 0.08), 0 10px 15px -5px rgba(4, 120, 87, 0.03)",
    transition: { type: "spring", stiffness: 300, damping: 25 }
  }
};

function HomePage() {
  return (
    <div className="overflow-hidden bg-[#FAFAFA] font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Subtle Ambient Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div variants={ambientFloat} animate="animate" className="absolute -left-[10%] -top-24 size-[40rem] rounded-full bg-teal-100/30 blur-[100px]" />
          <motion.div variants={ambientFloat} animate="animate" transition={{ delay: 2, duration: 10 }} className="absolute -right-[10%] top-1/4 size-[35rem] rounded-full bg-sky-100/30 blur-[100px]" />
          <motion.div variants={ambientFloat} animate="animate" transition={{ delay: 1, duration: 9 }} className="absolute left-[20%] -bottom-32 size-[30rem] rounded-full bg-orange-100/20 blur-[100px]" />
          
          <Star className="absolute left-1/4 top-16 size-4 text-slate-300" />
          <Sparkles className="absolute right-[14%] top-1/3 size-5 text-slate-300" />
          <img
            src={kidsBalance128}
            srcSet={`${kidsBalance128} 128w, ${kidsBalance192} 192w, ${kidsBalance256} 256w, ${kidsBalance384} 384w`}
            sizes="128px"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width={128}
            height={128}
            className="absolute -left-6 bottom-6 hidden size-32 opacity-70 mix-blend-multiply lg:block"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-100 bg-teal-50/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-800 backdrop-blur-md">
                    <Brain className="size-3.5" /> Neuroscience · WHO-guided · Indian-built
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-800 backdrop-blur-md">
                    <MessageCircle className="size-3.5" /> Real coach on WhatsApp
                  </span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                {/* Premium clean headline */}
                <div className="mt-8 inline-block max-w-2xl rounded-3xl bg-white/40 px-6 py-5 shadow-[0_2px_10px_rgb(0,0,0,0.02)] backdrop-blur-sm sm:px-8 sm:py-7 border border-white/60">
                  <h1 className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3rem]">
                    Tonight at 9pm, know <span className="text-teal-600 font-semibold">exactly what to say</span> when the phone fight starts.
                  </h1>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 font-light">
                  No more Googling at midnight. Get a <strong className="text-slate-900 font-medium">word-for-word script tonight</strong>, a real coach on WhatsApp this week, and a calmer evening by Sunday — built by Indian parents, backed by neuroscience.
                </p>
              </Reveal>
              <Reveal delay={220}>
                {/* Founder mini-strip */}
                <Link to="/about">
                  {/* <motion.div 
                    whileHover={{ y: -2 }}
                    className="mt-8 flex max-w-xl items-center gap-4 rounded-2xl border border-slate-200/60 bg-white/80 p-4 shadow-sm backdrop-blur-md transition-colors hover:border-teal-200"
                  >
                    <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-50 to-sky-50 text-2xl border border-teal-100/50">
                      ✍️
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">A letter from the founder</p>
                      <p className="mt-0.5 truncate font-display text-base font-medium text-slate-800 sm:text-lg">
                        "I weighed 130 kg. I knew the rules. I still couldn't follow them."
                      </p>
                      <p className="mt-1 flex items-center text-xs text-slate-500">
                        Suraj Prasad, Founder <span className="mx-2 h-1 w-1 rounded-full bg-slate-300"></span> Read the letter <ArrowRight className="ml-1 size-3" />
                      </p>
                    </div>
                  </motion.div> */}
                </Link>
              </Reveal>
              <Reveal delay={280}>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button asChild size="lg" className="h-14 gap-2 rounded-full bg-slate-900 px-8 text-base font-medium shadow-md hover:bg-slate-800">
                    <Link to="/risk-scan">
                      <Zap className="size-4 text-amber-400" /> Get tonight's script — free
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-14 gap-2 rounded-full border-slate-200 bg-white/50 px-8 text-base font-medium text-slate-700 backdrop-blur-sm hover:bg-slate-50">
                    <Link to="/plans">
                      See plans · from ₹499/mo
                    </Link>
                  </Button>
                </div>
                <p className="mt-4 text-xs font-medium text-slate-500">
                  Cancel anytime · WhatsApp coach included · ₹2,999 Crisis Pack if it's urgent
                </p>
              </Reveal>
              <Reveal delay={360}>
                <div className="mt-10">
                  <TrustChips />
                </div>
              </Reveal>
              <Reveal delay={420}>
                <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                  <StreakBadge />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 perspective-1000">
              <Reveal delay={200}>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 mx-auto max-w-sm lg:max-w-none"
                >
                  <SampleWhatsAppCard />
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <TrustedByStrip bgClassName="bg-white border-y border-slate-100" />

      {/* PARENT KITS — primary action ladder */}
      {/* <KitsStrip /> */}

      {/* STORIES OF HOPE (Redesigned Section) */}
      <section className="relative overflow-hidden bg-[#FCFBFA] py-24 sm:py-32">
        {/* Gentle Animated Mesh Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div 
            variants={ambientFloat} 
            animate="animate" 
            className="absolute -left-[10%] top-0 size-[45rem] rounded-full bg-emerald-50/40 blur-[120px]" 
          />
          <motion.div 
            variants={ambientFloat} 
            animate="animate" 
            transition={{ delay: 2, duration: 12 }} 
            className="absolute -right-[10%] bottom-0 size-[40rem] rounded-full bg-teal-50/40 blur-[120px]" 
          />
          <motion.div 
            variants={ambientFloat} 
            animate="animate" 
            transition={{ delay: 1, duration: 11 }} 
            className="absolute left-[30%] top-1/2 size-[35rem] -translate-y-1/2 rounded-full bg-orange-50/20 blur-[120px]" 
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100/60 bg-emerald-50/50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 shadow-sm backdrop-blur-md">
                  <Sparkles className="size-3.5" /> Stories of Hope
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="mt-6 font-display text-4xl font-medium leading-[1.15] tracking-tight text-slate-900 sm:text-5xl">
                  Real wins from <span className="font-semibold text-emerald-600">real families</span>
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-5 text-base leading-relaxed text-slate-500 sm:text-lg">
                  The danger feed is heavy. Here's the antidote — Indian parents and kids who turned it around.
                </p>
              </Reveal>
            </div>
            
            <Reveal delay={240}>
              <Link
                to="/stories"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/60 px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-md transition-all hover:border-emerald-200 hover:bg-white hover:text-emerald-700"
              >
                Read all wins 
                <ArrowRight className="size-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-600" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {POSITIVE_STORIES.slice(0, 3).map((s, i) => (
              <Reveal key={s.slug} delay={i * 100}>
                <motion.div
                  variants={storyCardHover}
                  initial="rest"
                  whileHover="hover"
                  className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/50 bg-white/80 backdrop-blur-sm transition-colors hover:border-emerald-100/80 hover:bg-white will-change-transform"
                >
                  <div className="flex flex-1 flex-col p-2 [&_hr]:border-slate-100 [&_span.badge]:bg-slate-50 [&_span.badge]:text-slate-600">
                    <StoryCard story={s} />
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TABBED FEATURE SHOWCASE */}
      <FeatureShowcaseTabs />

      {/* PROBLEM */}
      <section className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The Reality"
            eyebrowTone="berry"
            title={<>The modern parenting <span className="text-slate-500 font-light">challenge</span></>}
            description="Parents see the problem every day. HLTYBeings turns worry into clear, daily actions."
          />
          <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-5">
            {PROBLEMS.map(({ icon: Icon, title, tone, emoji }, i) => (
              <Reveal key={title} delay={i * 60}>
                <motion.div 
                  variants={gentleHover}
                  initial="rest"
                  whileHover="hover"
                  className="group relative flex h-full flex-col rounded-3xl border border-slate-200/60 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <span className={`grid size-12 place-items-center rounded-2xl ${TONE_BG[tone]}`}>
                    <Icon className="size-6" strokeWidth={1.5} />
                  </span>
                  <p className="mt-5 text-sm font-medium leading-snug text-slate-800">{title}</p>
                  <span className="absolute right-4 top-4 text-xl opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
                    {emoji}
                  </span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      {/* <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Approach"
            eyebrowTone="mint"
            title={<>From awareness to <span className="text-teal-600 font-semibold">action</span></>}
            description="Anyone can list dangers. We give parents real plans they can do tonight."
          />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              { tag: "01", title: "Not just info", desc: "Anyone can list dangers. We give parents a plan to follow today.", color: "bg-sky-50 text-sky-600", border: "hover:border-sky-200", icon: Sparkles },
              { tag: "02", title: "Not just bans", desc: "Bans don't work. We replace screen time with structured alternatives.", color: "bg-emerald-50 text-emerald-600", border: "hover:border-emerald-200", icon: Activity },
              { tag: "03", title: "Real systems", desc: "Daily routines, gradual targets, weekly check-ins.", color: "bg-orange-50 text-orange-600", border: "hover:border-orange-200", icon: ListChecks },
            ].map((item, i) => (
              <Reveal key={item.tag} delay={i * 80}>
                <motion.div 
                  variants={gentleHover}
                  initial="rest"
                  whileHover="hover"
                  className={`group relative h-full rounded-3xl border border-slate-100 bg-[#FCFCFC] p-8 transition-colors ${item.border}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-semibold text-slate-300">{item.tag}</span>
                    <span className={`grid size-12 place-items-center rounded-2xl ${item.color}`}>
                      <item.icon className="size-5" strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* INTERACTIVE DEMO */}
      <Suspense
        fallback={
          <SectionSkeleton
            tone="background"
            height={620}
            cards={2}
            label="Loading the routine builder demo"
          />
        }
      >
        <RoutineBuilderDemo />
      </Suspense>

      {/* WHY PARENTS TRUST US */}
      <section className="bg-slate-50 py-24 sm:py-32 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The proof"
            eyebrowTone="primary"
            title={<>Why parents trust <span className="text-teal-600 font-semibold">HLTYBeings</span></>}
            description="Three things parents tell us — over and over — set this apart from the noise online."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Zap,
                emoji: "⚡",
                title: "Action-based routines",
                desc: "No long lectures. Every plan is a small move you can do tonight, with a clear next step for tomorrow.",
                color: "bg-amber-50 text-amber-600",
              },
              {
                icon: ListChecks,
                emoji: "🗂️",
                title: "Structured plans",
                desc: "Day-by-day playbooks built around real family rhythms — meals, school, sleep — not generic screen-time tips.",
                color: "bg-indigo-50 text-indigo-600",
              },
              {
                icon: MessageCircle,
                emoji: "💬",
                title: "WhatsApp guidance",
                desc: "Personal nudges and check-ins on the app you already use. No new login. No new dashboard to forget.",
                color: "bg-teal-50 text-teal-600",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <motion.div 
                  variants={gentleHover}
                  initial="rest"
                  whileHover="hover"
                  className="group relative h-full rounded-3xl border border-slate-200/60 bg-white p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid size-12 place-items-center rounded-2xl ${item.color} transition-transform group-hover:scale-105`}>
                      <item.icon className="size-6" strokeWidth={1.5} />
                    </span>
                    <span className="text-2xl opacity-30 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0">
                      {item.emoji}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton size="lg" />
            <Button asChild size="lg" variant="outline" className="h-14 gap-2 rounded-full border-slate-200 px-8 text-base font-medium text-slate-700 bg-white hover:bg-slate-50">
              <Link to="/system">
                See the full system <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <Suspense
        fallback={
          <SectionSkeleton
            tone="background"
            height={520}
            cards={3}
            label="Loading testimonials"
          />
        }
      >
        <TestimonialsSection bgClassName="bg-white border-t border-slate-100" />
      </Suspense>

      {/* PRIMARY WAITLIST */}
      <PrimaryWaitlistCTA />
    </div>
  );
}

// Keeping the original HeroCard content but adapting its styling to the new design language
function HeroCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-50/50 via-sky-50/50 to-orange-50/50 blur-2xl" aria-hidden="true" />
      
      <motion.div 
        animate={{ y: [0, -5, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 -top-4 z-10 rounded-2xl border border-amber-100 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 shadow-sm"
      >
        ⭐ Today's plan
      </motion.div>
      <motion.div 
        animate={{ y: [0, -5, 0] }} 
        transition={{ duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-3 -bottom-3 z-10 rounded-2xl border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm"
      >
        ✓ On track
      </motion.div>

      <div className="rounded-[2rem] border border-slate-200/60 bg-white/95 p-6 shadow-xl backdrop-blur-sm sm:p-8">
        <div className="relative overflow-hidden rounded-2xl bg-slate-50 p-4">
          <img
            src={kidsFamily384}
            srcSet={`${kidsFamily256} 256w, ${kidsFamily384} 384w, ${kidsFamily512} 512w, ${kidsFamily768} 768w, ${kidsFamily} 1024w`}
            sizes="(min-width: 640px) 224px, 192px"
            alt="Happy family playing together"
            width={384}
            height={384}
            decoding="async"
            fetchPriority="high"
            className="mx-auto h-48 w-auto mix-blend-multiply sm:h-56"
          />
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="font-display text-lg font-medium text-slate-900">Aarav · Age 10</p>
            <p className="text-sm text-slate-500">Tuesday plan</p>
          </div>
          <span className="grid size-10 place-items-center rounded-full bg-slate-900 text-white shadow-sm">
            <Sparkles className="size-4" />
          </span>
        </div>
        <ul className="mt-5 space-y-3">
          {[
            { time: "4:30", label: "Outdoor play", color: "bg-emerald-50 text-emerald-600 border-emerald-100", emoji: "⚽" },
            { time: "6:00", label: "Gaming · 45 min", color: "bg-sky-50 text-sky-600 border-sky-100", emoji: "🎮" },
            { time: "9:00", label: "Devices off", color: "bg-indigo-50 text-indigo-600 border-indigo-100", emoji: "🌙" },
          ].map((row) => (
            <li key={row.label} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-sm transition-colors hover:border-slate-200">
              <span className={`grid size-10 place-items-center rounded-xl border ${row.color} text-lg`}>
                {row.emoji}
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">{row.label}</p>
                <p className="text-xs text-slate-500">{row.time} PM</p>
              </div>
              <span className="size-2 rounded-full bg-slate-300" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}