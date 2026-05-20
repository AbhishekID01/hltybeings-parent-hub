import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Download,
  FileText,
  Headphones,
  Image as ImageIcon,
  MessageCircle,
  PlayCircle,
  Puzzle,
} from "lucide-react";
import type { Resource, ResourceFormat, ResourceTopic } from "@/data/resources";
import { resourceLink } from "@/lib/links";

const FORMAT_ICON: Record<ResourceFormat, typeof PlayCircle> = {
  Video: PlayCircle,
  "Downloadable PDF": Download,
  Text: FileText,
  Interactive: Puzzle,
  Carousel: ImageIcon,
  "Carousel / Reel": ImageIcon,
  Audio: Headphones,
};

const TOPIC_TONE: Record<ResourceTopic, string> = {
  Gaming: "bg-primary-soft text-primary",
  "Misuse of Tech": "bg-berry/10 text-berry",
};

export function ResourceCard({ resource: r }: { resource: Resource }) {
  const Icon = FORMAT_ICON[r.format] ?? FileText;
  const wa = resourceLink(r.id, r.hook);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border/60 bg-background p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${TOPIC_TONE[r.topic]}`}
        >
          {r.topic}
        </span>
        <span className="grid size-10 place-items-center rounded-2xl bg-muted text-foreground shadow-sm transition-transform group-hover:rotate-[-6deg]">
          <Icon className="size-5" strokeWidth={2.2} />
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
        {r.hook}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {r.idea}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-muted-foreground">
        <span className="rounded bg-muted px-1.5 py-0.5 uppercase tracking-wider">
          {r.contentType}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3" /> {r.duration}
        </span>
        <span>· {r.audience.join(", ")}</span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/60 pt-4">
        <Link
          to={r.linkTarget as "/guides"}
          className="inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-pop"
        >
          {r.ctaText} <ArrowRight className="size-3.5" />
        </Link>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-[oklch(0.95_0.05_150)] px-3 py-2 text-xs font-bold text-[oklch(0.4_0.12_150)] transition hover:bg-[oklch(0.9_0.08_150)]"
        >
          <MessageCircle className="size-3.5" /> WhatsApp
        </a>
      </div>

      <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
        {r.id} · → {r.linkTarget}
      </p>
    </article>
  );
}
