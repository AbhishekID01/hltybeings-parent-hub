import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

type Testimonial = {
  quote: string;
  parent: string;
  context: string;
  outcome: string;
  tone: "primary" | "mint" | "sun";
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I caught my 11-year-old in a Discord server with strangers. The coach replied in 20 minutes with a script — we had a calm conversation that night, no shouting.",
    parent: "Priya M.",
    context: "Mom of 11-yr-old · Bengaluru",
    outcome: "Family+ · Crisis handled in 1 evening",
    tone: "primary",
  },
  {
    quote:
      "BGMI was eating 5 hours a day. The 30-day reset plan gave us a routine my son actually agreed to. Grades back up, fewer fights at dinner.",
    parent: "Rakesh & Anita S.",
    context: "Parents of 14-yr-old · Pune",
    outcome: "Family · 4 weeks to a new routine",
    tone: "mint",
  },
  {
    quote:
      "Three kids, three phones, three sets of rules — I was drowning. The annual plan and one shared coach made our home calm again.",
    parent: "Meera K.",
    context: "Mom of 7, 11 & 14 · Chennai",
    outcome: "Annual Saver · Whole-family routine",
    tone: "sun",
  },
];

const TONE_BG: Record<Testimonial["tone"], string> = {
  primary: "bg-primary-soft border-primary/20",
  mint: "bg-mint/30 border-mint/40",
  sun: "bg-sun/30 border-sun-foreground/20",
};

const TONE_ICON: Record<Testimonial["tone"], string> = {
  primary: "bg-primary text-primary-foreground",
  mint: "bg-mint-foreground text-mint",
  sun: "bg-sun-foreground text-sun",
};

export function TestimonialsSection({
  eyebrow = "Real parents",
  title,
  description = "Names changed where requested. Outcomes verified with families before publishing.",
  bgClassName = "bg-background",
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  bgClassName?: string;
}) {
  return (
    <section className={bgClassName}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow={eyebrow}
          eyebrowTone="primary"
          title={
            title ?? (
              <>
                Parents who got their <span className="text-brand-gradient">evenings back</span>
              </>
            )
          }
          description={description}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.parent} delay={i * 80}>
              <article
                className={`flex h-full flex-col gap-4 rounded-3xl border-2 p-6 shadow-pop ${TONE_BG[t.tone]}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex size-9 items-center justify-center rounded-full ${TONE_ICON[t.tone]}`}
                  >
                    <Quote className="size-4" />
                  </span>
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="size-3.5 fill-sun-foreground text-sun-foreground"
                      />
                    ))}
                  </div>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-foreground">"{t.quote}"</p>
                <div className="border-t border-foreground/10 pt-4">
                  <p className="font-display text-base font-bold text-foreground">{t.parent}</p>
                  <p className="text-xs text-muted-foreground">{t.context}</p>
                  <p className="mt-2 inline-flex rounded-full bg-card/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground/80">
                    {t.outcome}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
