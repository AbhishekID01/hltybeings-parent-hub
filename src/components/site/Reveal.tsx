import { useEffect, useState, type ReactNode } from "react";
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li";
};

/**
 * SSR-safe reveal: content is visible by default (good for SEO, LCP, no-JS,
 * and users with prefers-reduced-motion). On the client we briefly hide it,
 * then fade-up when it scrolls into view. This avoids hiding above-the-fold
 * content from crawlers and avoids a flash-of-invisible-content on slow JS.
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const { ref, shown } = useRevealOnScroll<HTMLDivElement>();
  const [hydrated, setHydrated] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setHydrated(true);
    if (typeof window !== "undefined" && window.matchMedia) {
      setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const animate = hydrated && !reduced;
  const isVisible = !animate || shown;

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
