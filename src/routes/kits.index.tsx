import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { KITS } from "@/data/kits";

export const Route = createFileRoute("/kits/")({
  head: () => ({
    meta: [
      { title: "Parent Kits — Pick the one that matches tonight's problem" },
      {
        name: "description",
        content:
          "Five problem-led kits for Indian parents — Screen Reset, Sleep Fix, Anger & Behaviour, Online Safety, Beginner. Each kit bundles the right scripts, science and replacements.",
      },
      { property: "og:title", content: "Parent Kits — HLTYBeings" },
      {
        property: "og:description",
        content:
          "Pick the kit that matches your problem tonight. Scripts, science, replacements — all in one place.",
      },
    ],
  }),
  component: KitsIndex,
});

// Premium Ambient Floating Effect for the Background Mesh
const ambientFloat = {
  animate: {
    y: [0, -15, 0],
    x: [0, 10, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" }
  }
};

// Smooth, SaaS-grade Hover Lift for Cards
const cardHover = {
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

// Subtle Image Zoom on Hover
const imageZoom = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } 
  }
};

// Emotional lifestyle images mapping for the kits
const KIT_IMAGES = [
  "https://images.unsplash.com/photo-1595064871923-a1fb97e88fb5?auto=format&fit=crop&q=80&w=800", // Screen Reset / Active Play
  "https://images.unsplash.com/photo-1544257127-142279ce8590?auto=format&fit=crop&q=80&w=800", // Sleep Fix
  "https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&q=80&w=800", // Anger & Behaviour
  "https://images.unsplash.com/photo-1602052793312-b99c2a9ee797?auto=format&fit=crop&q=80&w=800", // Online Safety
  "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800", // Beginner / General
];

function KitsIndex() {
  return (
    <div className="overflow-hidden bg-[#FAFAFA] font-sans min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-28 lg:pb-24">
        {/* Subtle Ambient Background Mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div variants={ambientFloat} animate="animate" className="absolute -left-[10%] -top-24 size-[40rem] rounded-full bg-teal-100/30 blur-[100px]" />
          <motion.div variants={ambientFloat} animate="animate" transition={{ delay: 2, duration: 10 }} className="absolute -right-[10%] top-1/4 size-[35rem] rounded-full bg-sky-100/30 blur-[100px]" />
          <motion.div variants={ambientFloat} animate="animate" transition={{ delay: 1, duration: 9 }} className="absolute left-[20%] -bottom-32 size-[30rem] rounded-full bg-orange-100/20 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <SectionHeading
            eyebrow="Parent Kits"
            eyebrowTone="primary"
            title={<>Pick the kit for <span className="text-teal-600">tonight's problem</span></>}
            description="No more scrolling 60 pages. Each kit bundles the script, the science, the replacement and the upgrade — for the one thing keeping you up tonight."
          />
        </div>
      </section>

      {/* KITS GRID SECTION */}
      <section className="relative border-t border-slate-100 bg-[#FCFBFA] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {KITS.map((kit, i) => (
              <Reveal key={kit.id} delay={i * 80} className="h-full">
                <Link
                  to="/kits/$kitId"
                  params={{ kitId: kit.slug }}
                  className="group block h-full focus-visible:outline-teal-500"
                >
                  <motion.div
                    variants={cardHover}
                    initial="rest"
                    whileHover="hover"
                    className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white p-4 transition-colors hover:border-emerald-100/80 sm:p-5"
                  >
                    {/* Emotional Lifestyle Image with Ambient Glow */}
                    <div className="relative h-56 w-full shrink-0 sm:h-64">
                      {/* Ambient Blurred Glow Behind Image */}
                      <div className="absolute inset-0 translate-y-4 scale-95 rounded-3xl bg-teal-100/60 blur-2xl transition-opacity duration-500 group-hover:opacity-80" aria-hidden="true" />
                      
                      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-100">
                        <motion.img
                          variants={imageZoom}
                          src={KIT_IMAGES[i % KIT_IMAGES.length]}
                          alt={kit.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        {/* Soft Gradient Overlay for cinematic lighting and blending */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent mix-blend-multiply opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/20 to-transparent mix-blend-overlay" />
                      </div>
                    </div>
                    
                    {/* Card Content */}
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3">
                      <h2 className="font-display text-2xl font-medium text-slate-900">
                        {kit.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-500">
                        {kit.problem}
                      </p>

                      {/* Card Footer */}
                      <div className="mt-auto pt-8">
                        <div className="flex flex-col items-start gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                          <p className="text-sm font-semibold text-emerald-600">
                            {kit.promise}
                          </p>
                          <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-700">
                            Open kit <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}