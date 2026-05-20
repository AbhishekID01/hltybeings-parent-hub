import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { SiteMapItem } from "@/data/site-map";

export function MapChip({
  item,
  index = 0,
  className = "",
}: {
  item: SiteMapItem;
  index?: number;
  className?: string;
}) {
  return (
    <Link
      to={item.to}
      title={item.desc}
      style={{ animationDelay: `${index * 35}ms` }}
      className={`group inline-flex w-[180px] items-center gap-2 rounded-2xl border-2 border-border/70 bg-background/95 px-3 py-2 text-left text-xs font-bold text-foreground shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft hover:text-primary hover:shadow-pop motion-safe:animate-fade-in ${className}`}
    >
      <span aria-hidden="true" className="text-base leading-none shrink-0">
        {item.emoji}
      </span>
      <span className="flex-1 leading-tight line-clamp-2">{item.label}</span>
      <ArrowRight className="size-3 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
    </Link>
  );
}
