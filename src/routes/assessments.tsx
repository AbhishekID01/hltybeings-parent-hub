import { createFileRoute, Link } from "@tanstack/react-router";
import { RelatedResources } from "@/components/resources/RelatedResources";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { GAMING_HEALTH_SCORE, scoreQuiz, type QuizQuestion } from "@/data/assessments";
import { scoreLink } from "@/lib/links";

export const Route = createFileRoute("/assessments")({
  head: () => ({
    meta: [
      { title: "Assessments — HLTYBeings Gaming Health Score" },
      {
        name: "description",
        content:
          "Take a 2-minute Gaming Health Score quiz and get a personalised plan for your child. Free, private, no signup.",
      },
      { property: "og:title", content: "Gaming Health Score — HLTYBeings" },
      {
        property: "og:description",
        content:
          "Answer 8 simple questions and get a personal score, traffic-light band and 3 next steps.",
      },
    ],
  }),
  component: AssessmentsPage,
});

const BAND_STYLES: Record<string, string> = {
  Green: "from-mint to-mint/60 text-mint-foreground border-mint-foreground/30",
  Amber: "from-sun to-sun/60 text-sun-foreground border-sun-foreground/30",
  Red: "from-berry to-berry/70 text-primary-foreground border-berry/40",
};

function AssessmentsPage() {
  const quiz = GAMING_HEALTH_SCORE;
  const [step, setStep] = useState(0); // 0..N-1 questions, N = result
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const total = quiz.questions.length;
  const isResult = step >= total;

  const current: QuizQuestion | undefined = quiz.questions[step];

  function pick(score: number) {
    if (!current) return;
    const next = { ...answers, [current.id]: score };
    setAnswers(next);
    setStep((s) => s + 1);
  }

  function reset() {
    setAnswers({});
    setStep(0);
  }

  const result = isResult ? scoreQuiz(quiz, answers) : null;

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <SectionHeading
            eyebrow="Assessments"
            eyebrowTone="berry"
            title={<>{quiz.title} <span className="ml-1 align-middle">{quiz.emoji}</span></>}
            description={quiz.subtitle}
          />
        </div>
        <svg className="block w-full text-card" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <div className="rounded-[2rem] border-2 border-border/60 bg-background p-6 shadow-pop sm:p-10">
              {!isResult && current ? (
                <>
                  {/* Progress */}
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <span>Question {step + 1} of {total}</span>
                    <span>{Math.round(((step) / total) * 100)}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${((step) / total) * 100}%` }}
                    />
                  </div>

                  <h2 className="mt-8 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                    {current.prompt}
                  </h2>
                  {current.helper && (
                    <p className="mt-2 text-sm text-muted-foreground">{current.helper}</p>
                  )}

                  <div className="mt-6 grid gap-3">
                    {current.options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => pick(opt.score)}
                        className="group flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-border/60 bg-card px-5 py-4 text-left text-sm font-bold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary-soft hover:shadow-pop"
                      >
                        <span>{opt.label}</span>
                        <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                      </button>
                    ))}
                  </div>

                  {step > 0 && (
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
                      >
                        <ArrowLeft className="size-4" /> Back
                      </button>
                    </div>
                  )}
                </>
              ) : result ? (
                <ResultView
                  score={result.normalised}
                  band={result.band}
                  quizId={quiz.id}
                  onReset={reset}
                />
              ) : null}
            </div>
          </Reveal>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Private — answers stay in your browser. Nothing is uploaded.
          </p>
        </div>
      </section>
      <RelatedResources route="/assessments" />
    </div>
  );
}

function ResultView({
  score,
  band,
  quizId,
  onReset,
}: {
  score: number;
  band: ReturnType<typeof scoreQuiz>["band"];
  quizId: string;
  onReset: () => void;
}) {
  const style = BAND_STYLES[band.band] ?? BAND_STYLES.Amber;
  return (
    <div>
      <div className={`relative overflow-hidden rounded-3xl border-2 bg-gradient-to-br p-8 ${style}`}>
        <span className="absolute right-4 top-4">
          <Sparkles className="size-6 opacity-70" />
        </span>
        <p className="text-xs font-bold uppercase tracking-wider opacity-90">Your score</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-display text-7xl font-bold leading-none">{score}</span>
          <span className="font-display text-xl font-bold opacity-80">/ 100</span>
        </div>
        <p className="mt-4 font-display text-2xl font-bold">{band.headline}</p>
        <p className="mt-2 text-sm leading-relaxed opacity-95">{band.summary}</p>

        {/* Gauge bar */}
        <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-card/30">
          <div className="h-full rounded-full bg-card" style={{ width: `${score}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-[10px] font-bold uppercase opacity-80">
          <span>Healthy</span>
          <span>Watch</span>
          <span>Reset</span>
        </div>
      </div>

      <h3 className="mt-8 font-display text-xl font-bold text-foreground">Your next 3 steps</h3>
      <ul className="mt-4 space-y-3">
        {band.nextSteps.map((s) => (
          <li key={s} className="flex items-start gap-3 rounded-2xl border-2 border-border/50 bg-card p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
            <p className="text-sm font-semibold text-foreground">{s}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={scoreLink(quizId, score, band.band)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5"
        >
          Build my plan on WhatsApp <ArrowRight className="size-4" />
        </a>
        <Button variant="outline" onClick={onReset} className="gap-2 rounded-full border-2 font-semibold">
          <RotateCcw className="size-4" /> Retake
        </Button>
      </div>

      <div className="mt-6 text-center">
        <Link to="/guides" className="text-sm font-semibold text-primary hover:underline">
          Or open the matching guide →
        </Link>
      </div>
    </div>
  );
}
