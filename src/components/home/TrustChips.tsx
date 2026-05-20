import { Shield, Users, Sparkles, BookOpen } from "lucide-react";

const CHIPS = [
  { icon: Shield, label: "Coach-Reviewed" },
  { icon: Users, label: "Indian Families First" },
  { icon: Sparkles, label: "No Ads · No Selling Data" },
  { icon: BookOpen, label: "Research-Backed" },
] as const;

export function TrustChips({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3 ${className}`}
      aria-label="Why parents trust HLTYBeings"
    >
      {CHIPS.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-border/60 bg-card/80 px-3 py-1.5 text-xs font-bold text-foreground shadow-sm backdrop-blur"
        >
          <Icon className="size-3.5 text-primary" />
          {label}
        </span>
      ))}
    </div>
  );
}
