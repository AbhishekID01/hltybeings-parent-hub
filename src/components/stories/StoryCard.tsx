import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import {
  CATEGORY_EMOJI,
  CATEGORY_LABEL,
  type PositiveStory,
} from "@/data/positive-stories";

const TONE_BG: Record<PositiveStory["tone"], string> = {
  primary: "bg-primary-soft border-primary/20",
  mint: "bg-mint/30 border-mint/40",
  sun: "bg-sun/30 border-sun-foreground/20",
};

const TONE_BADGE: Record<PositiveStory["tone"], string> = {
  primary: "bg-primary text-primary-foreground",
  mint: "bg-mint-foreground text-mint",
  sun: "bg-sun-foreground text-sun",
};

export function StoryCard({ story }: { story: PositiveStory }) {
  return (
    <Link
      to="/stories/$slug"
      params={{ slug: story.slug }}
      className={`group flex h-full flex-col gap-4 rounded-3xl border-2 p-6 shadow-pop transition-all hover:-translate-y-1 hover:rotate-[-0.5deg] ${TONE_BG[story.tone]}`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${TONE_BADGE[story.tone]}`}
        >
          <span aria-hidden>{CATEGORY_EMOJI[story.category]}</span>
          {CATEGORY_LABEL[story.category]}
        </span>
        {story.durationDays ? (
          <span className="text-[11px] font-bold uppercase tracking-wider text-foreground/60">
            {story.durationDays}d
          </span>
        ) : null}
      </div>

      <h3 className="font-display text-lg font-bold leading-snug text-foreground">
        {story.headline}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-foreground/80">
        {story.oneLiner}
      </p>

      <div className="border-t border-foreground/10 pt-4">
        <p className="font-display text-sm font-bold text-foreground">
          {story.protagonist}
        </p>
        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3" /> {story.city}
        </p>
        <p className="mt-2 inline-flex rounded-full bg-card/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground/80">
          {story.outcome}
        </p>
      </div>

      <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
        Read full story
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
