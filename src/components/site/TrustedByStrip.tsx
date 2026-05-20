import { Newspaper, GraduationCap, Users, Award, Radio, BookOpen } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Logo = {
  name: string;
  kind: string;
  icon: typeof Newspaper;
};

const LOGOS: Logo[] = [
  { name: "DPS Network Schools", kind: "School partner", icon: GraduationCap },
  { name: "Mom-Connect India", kind: "Parent community · 40k", icon: Users },
  { name: "The Indian Parent", kind: "As featured in", icon: Newspaper },
  { name: "TechSafe India", kind: "Aligned framework", icon: Award },
  { name: "ParentPod Podcast", kind: "Featured guests", icon: Radio },
  { name: "EduWeek India", kind: "Op-ed contributors", icon: BookOpen },
];

/**
 * "As featured in / trusted by" strip.
 * Logo-style row using lucide icons + name pills (no third-party brand assets shipped).
 * Replace `LOGOS` with real partners + swap icons for actual <img> SVGs when ready.
 */
export function TrustedByStrip({
  label = "As featured in & trusted by",
  bgClassName = "bg-card",
}: {
  label?: string;
  bgClassName?: string;
}) {
  return (
    <section className={bgClassName} aria-label="Featured in and trusted by">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <Reveal>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            {label}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <ul
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6"
            role="list"
          >
            {LOGOS.map(({ name, kind, icon: Icon }) => (
              <li
                key={name}
                className="group flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-border/50 bg-background/60 px-3 py-4 text-center transition hover:border-primary/30 hover:bg-background"
                title={kind}
              >
                <Icon
                  className="size-5 text-muted-foreground transition group-hover:text-primary"
                  strokeWidth={2.2}
                />
                <span className="text-xs font-bold leading-tight text-foreground">
                  {name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {kind}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
