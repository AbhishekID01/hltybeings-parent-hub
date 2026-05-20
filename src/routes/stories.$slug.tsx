import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { StoryCard } from "@/components/stories/StoryCard";
import {
  CATEGORY_EMOJI,
  CATEGORY_LABEL,
  getRelatedStories,
  getStoryBySlug,
  type PositiveStory,
} from "@/data/positive-stories";

export const Route = createFileRoute("/stories/$slug")({
  loader: ({ params }) => {
    const story = getStoryBySlug(params.slug);
    if (!story) throw notFound();
    return { story };
  },
  head: ({ loaderData }) => {
    const story = loaderData?.story;
    if (!story) {
      return { meta: [{ title: "Story not found | HLTYBeings" }] };
    }
    const title = `${story.headline} | HLTYBeings`;
    return {
      meta: [
        { title },
        { name: "description", content: story.oneLiner },
        { property: "og:title", content: story.headline },
        { property: "og:description", content: story.oneLiner },
        { name: "twitter:title", content: story.headline },
        { name: "twitter:description", content: story.oneLiner },
      ],
    };
  },
  component: StoryDetailPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-foreground">
        Story not found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The story you're looking for may have been moved.
      </p>
      <Button asChild className="mt-6">
        <Link to="/stories">Browse all stories</Link>
      </Button>
    </div>
  ),
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Couldn't load this story
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">{error.message}</p>
        <Button
          className="mt-6"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Retry
        </Button>
      </div>
    );
  },
});

const TONE_HERO: Record<PositiveStory["tone"], string> = {
  primary: "from-primary-soft via-background to-sky/40",
  mint: "from-mint/40 via-background to-primary-soft",
  sun: "from-sun/40 via-background to-mint/30",
};

function StoryDetailPage() {
  const data = Route.useLoaderData() as { story: PositiveStory };
  const story = data.story;
  const related = getRelatedStories(story.slug, 3);

  return (
    <div className="bg-background">
      {/* HERO */}
      <section
        className={`relative overflow-hidden bg-gradient-to-br ${TONE_HERO[story.tone]}`}
      >
        <div className="mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
          <Link
            to="/stories"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" /> All stories
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur">
              <span aria-hidden>{CATEGORY_EMOJI[story.category]}</span>
              {CATEGORY_LABEL[story.category]}
            </span>
            {story.durationDays ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-card/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground/70 backdrop-blur">
                {story.durationDays} days
              </span>
            ) : null}
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
            {story.headline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground/80">
            {story.oneLiner}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/80">
            <span className="font-bold text-foreground">{story.protagonist}</span>
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <MapPin className="size-3.5" /> {story.city}
            </span>
            <span className="rounded-full bg-card/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground/80 backdrop-blur">
              {story.outcome}
            </span>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <article className="space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
            {story.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </article>

          {/* What changed */}
          <div className="mt-12 rounded-3xl border-2 border-border/60 bg-card p-6 shadow-pop sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-mint-foreground">
              <Sparkles className="size-3.5" /> What changed
            </span>
            <ul className="mt-5 space-y-3">
              {story.changes.map((c, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-foreground/85">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-start gap-4 rounded-3xl bg-primary-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-foreground">
                Want this for your family?
              </p>
              <p className="mt-1 text-sm text-foreground/75">
                Pick the kit that matches tonight's problem.
              </p>
            </div>
            <Button asChild size="lg" className="gap-2 rounded-full">
              <Link
                to={story.relatedKit ? "/kits/$kitId" : "/kits"}
                params={story.relatedKit ? { kitId: story.relatedKit } : undefined}
              >
                {story.relatedKit ? "Open the matching kit" : "Browse parent kits"}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 ? (
        <section className="bg-mesh-soft">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              More stories of hope
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s, i) => (
                <Reveal key={s.slug} delay={i * 60}>
                  <StoryCard story={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
