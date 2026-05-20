import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Quote, X } from "lucide-react";
import { talks } from "@/data/awareness";
import { talkLink } from "@/lib/links";

export const Route = createFileRoute("/awareness/talks")({
  head: () => ({
    meta: [
      { title: "Parent Talk Scripts — Tough Conversations Made Easy | HLTYBeings" },
      {
        name: "description",
        content:
          "Opening lines, key points and what NOT to do for 10 critical parent-child conversations.",
      },
      { property: "og:title", content: "Talk Scripts — HLTYBeings" },
      {
        property: "og:description",
        content: "Scripted opening lines + key points for first phone, screen time, gaming and more tough talks.",
      },
    ],
  }),
  component: TalksPage,
});

function TalksPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Talk <span className="text-brand-gradient">scripts</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Hard conversations get easier with the right opening line. Tap a topic.
          </p>
        </Reveal>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {talks.map((t, i) => (
            <Reveal key={t.topic} delay={i * 30}>
              <AccordionItem
                value={t.topic}
                className="overflow-hidden rounded-3xl border-2 border-border/60 bg-card shadow-pop"
              >
                <AccordionTrigger className="px-5 py-4 text-left hover:no-underline">
                  <div className="flex flex-1 flex-col items-start gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {t.ageRange && (
                        <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                          Ages {t.ageRange}
                        </span>
                      )}
                      {t.recommendedTiming && (
                        <span className="rounded-full bg-sun/40 px-2.5 py-0.5 text-[11px] font-semibold text-sun-foreground">
                          ⏰ {t.recommendedTiming}
                        </span>
                      )}
                    </div>
                    <span className="font-display text-lg font-bold text-foreground">{t.topic}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 border-t-2 border-border/40 bg-muted/20 px-5 py-5">
                  {t.whyMatters && (
                    <Field label="Why this matters">{t.whyMatters}</Field>
                  )}
                  {t.openingLine && (
                    <div className="rounded-2xl border-2 border-primary/30 bg-primary-soft p-4">
                      <Quote className="size-4 text-primary" />
                      <p className="mt-1.5 italic leading-relaxed text-foreground">
                        "{t.openingLine}"
                      </p>
                    </div>
                  )}
                  {t.keyPoints && (
                    <Field label="Key points to cover">{t.keyPoints}</Field>
                  )}
                  {t.whatNotToDo && (
                    <div className="flex gap-3 rounded-2xl border-2 border-risk-5/40 bg-risk-5/10 p-4 text-sm">
                      <X className="size-4 shrink-0 text-risk-5" />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-risk-5">
                          What NOT to do
                        </p>
                        <p className="mt-0.5 text-foreground">{t.whatNotToDo}</p>
                      </div>
                    </div>
                  )}
                  <Button asChild size="sm" className="gap-2 rounded-full">
                    <a href={talkLink(t.topic)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-3.5" /> Practice on WhatsApp
                    </a>
                  </Button>
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-foreground">{children}</p>
    </div>
  );
}
