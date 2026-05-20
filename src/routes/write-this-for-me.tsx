import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  PenLine,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WRITE_THIS_FOR_ME, formatWriteThisPrice, formatInr } from "@/data/plans";
import { writeThisForMeLink } from "@/lib/links";

export const Route = createFileRoute("/write-this-for-me")({
  head: () => ({
    meta: [
      { title: "Write This For Me — ₹299 single parenting script | HLTYBeings" },
      {
        name: "description",
        content:
          "Stuck on what to say to your child tonight? A real HLTYBeings coach writes you one perfect WhatsApp script in 6 hours. ₹299 one-time. No subscription.",
      },
      { property: "og:title", content: "Write This For Me — ₹299, one perfect script" },
      {
        property: "og:description",
        content:
          "One word-for-word parenting script, written by a real coach in 6 hours. ₹299 one-time. No subscription.",
      },
    ],
  }),
  component: WriteThisForMePage,
});

const WHEN_OPTIONS = [
  "Tonight (within 6 hrs)",
  "Tomorrow morning",
  "This weekend",
  "Sometime this week",
];

function WriteThisForMePage() {
  const [childAge, setChildAge] = useState("");
  const [situation, setSituation] = useState("");
  const [needBy, setNeedBy] = useState(WHEN_OPTIONS[0]);

  const canSubmit = childAge.trim().length > 0 && situation.trim().length >= 10;
  const checkoutHref = canSubmit
    ? writeThisForMeLink({ childAge, situation: situation.trim(), needBy })
    : "#";

  return (
    <main className="bg-background">
      {/* HERO */}
      <section className="bg-hero-gradient">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              <PenLine className="size-3.5" /> One-time · {formatWriteThisPrice()} · No subscription
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Write This For Me.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
              Tell us the situation. A real HLTYBeings coach writes you{" "}
              <strong className="text-foreground">one perfect script</strong> — Hindi + English,
              ready to send — and delivers it on WhatsApp in <strong>6 hours</strong>.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 font-semibold">
                <Clock className="size-3.5 text-primary" /> 6-hour delivery
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 font-semibold">
                <MessageCircle className="size-3.5 text-mint-foreground" /> Hindi + English
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 font-semibold">
                <CheckCircle2 className="size-3.5 text-berry" /> Written by a human coach
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT YOU GET + FORM */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* What's included */}
          <Reveal>
            <div className="rounded-3xl border-2 border-border/60 bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-foreground">
                What you get for {formatWriteThisPrice()}
              </h2>
              <ul className="mt-5 space-y-3">
                {WRITE_THIS_FOR_ME.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm text-foreground/85 sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl bg-mint/30 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-mint-foreground">
                  Best for
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-foreground/80">
                  {WRITE_THIS_FOR_ME.bestFor.slice(0, 4).map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-mint-foreground">•</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={80}>
            <div className="rounded-3xl border-2 border-primary/30 bg-card p-6 shadow-pop sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Step 1 of 1 · 60 seconds
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                Tell your coach what you need
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <Label htmlFor="age" className="text-sm font-semibold">
                    Your child's age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    min={3}
                    max={20}
                    placeholder="e.g. 11"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    className="mt-1.5 h-11"
                  />
                </div>

                <div>
                  <Label htmlFor="situation" className="text-sm font-semibold">
                    The situation in 2–3 lines
                  </Label>
                  <Textarea
                    id="situation"
                    rows={5}
                    maxLength={500}
                    placeholder="e.g. He won't put the phone down at 10pm. Last night ended in shouting. I want to say something tonight that doesn't start a fight."
                    value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                    className="mt-1.5"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {situation.length}/500 · the more specific, the better the script
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-semibold">When do you need it?</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {WHEN_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setNeedBy(opt)}
                        className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition ${
                          needBy === opt
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-foreground hover:border-primary/40"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  asChild={canSubmit}
                  disabled={!canSubmit}
                  size="lg"
                  className="w-full gap-2 rounded-full font-semibold"
                >
                  {canSubmit ? (
                    <a href={checkoutHref} target="_blank" rel="noreferrer">
                      <Sparkles className="size-4" /> Send to coach · pay {formatWriteThisPrice()} on WhatsApp
                    </a>
                  ) : (
                    <span>
                      <Sparkles className="size-4" /> Fill the situation to continue
                    </span>
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  We'll confirm payment & SLA on WhatsApp before charging. Refund if we miss the 6-hr window.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICE ANCHOR — upgrade nudge */}
      <section className="bg-mesh-soft">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <div className="rounded-3xl border-2 border-berry/30 bg-card p-6 sm:p-8">
              <SectionHeading
                eyebrow="Quick math"
                eyebrowTone="berry"
                title={
                  <>
                    Got 1 script for {formatWriteThisPrice()}? Get{" "}
                    <span className="text-brand-gradient">unlimited for {formatInr(499)}/mo</span>.
                  </>
                }
                description="Family Plan includes 5 WhatsApp questions a month, all guides, all printables, and the Trend Radar — for less than 2× the price of one script."
              />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/plans">
                    See Family Plan <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Link to="/crisis-pack" className="text-sm font-bold text-berry hover:underline">
                  Or it's already a crisis → Crisis Pack ₹2,999
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
