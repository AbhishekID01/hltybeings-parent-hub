import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { WHATSAPP_URL } from "@/lib/links";
import rootedMarkSvg from "@/assets/rooted-mark.svg";
import rootedMark2x from "@/assets/rooted-mark-80.png";
import rootedMark3x from "@/assets/rooted-mark-120.png";
import rootedMark4x from "@/assets/rooted-mark-160.png";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-border/50 bg-gradient-to-br from-sky/30 via-card to-mint/30">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute -left-12 -top-12 size-40 blob-1 bg-primary/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-16 -right-10 size-48 blob-2 bg-berry/10" aria-hidden="true" />

      {/* Huge Oversized Background Text */}
      <motion.div
        className="pointer-events-none absolute bottom-[-6%] left-0 right-0 z-0 flex select-none justify-center overflow-hidden mix-blend-overlay"
        animate={{
          y: [0, -10, 0],
          opacity: [0.03, 0.07, 0.03],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        <span className="bg-gradient-to-b from-foreground to-foreground/0 bg-clip-text font-display text-[20vw] font-black leading-none tracking-[0.05em] text-transparent blur-[2px]">
          ROOTED
        </span>
      </motion.div>

      {/* Main Content (Elevated above the background text) */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <picture>
                <source type="image/svg+xml" srcSet={rootedMarkSvg} />
                <img
                  src={rootedMark2x}
                  srcSet={`${rootedMark2x} 1x, ${rootedMark3x} 2x, ${rootedMark4x} 3x`}
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 drop-shadow-sm"
                />
              </picture>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                  Rooted
                </span>
                <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  by Hlty Beings
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-md text-base font-semibold leading-snug text-foreground">
              Raising healthy kids in a scrolling world.
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Small daily moves. Calmer homes. Off-screen childhoods. 🌱
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-foreground">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li><Link to="/explore" className="font-bold text-primary hover:underline">→ Explore Map</Link></li>
              <li><Link to="/system" className="text-muted-foreground transition-colors hover:text-primary">The System</Link></li>
              <li><Link to="/library" className="text-muted-foreground transition-colors hover:text-primary">Library</Link></li>
              <li><Link to="/plans" className="text-muted-foreground transition-colors hover:text-primary">Plans</Link></li>
              <li><Link to="/crisis-pack" className="text-muted-foreground transition-colors hover:text-primary">Crisis Pack</Link></li>
              <li><Link to="/stories" className="text-muted-foreground transition-colors hover:text-primary">Stories of Hope ✨</Link></li>
              <li><Link to="/sitemap" className="text-muted-foreground transition-colors hover:text-primary">Sitemap</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-foreground">About</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li><Link to="/about" className="text-muted-foreground transition-colors hover:text-primary">About</Link></li>
              <li><Link to="/contact" className="text-muted-foreground transition-colors hover:text-primary">Contact</Link></li>
              <li><Link to="/urgent" className="text-muted-foreground transition-colors hover:text-primary">Urgent Help</Link></li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                  WhatsApp Support
                </a>
              </li>
              <li><span className="text-muted-foreground">TechSafe Coalition</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-dashed border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} HLTYBeings. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Made with <Heart className="size-3.5 fill-primary text-primary" /> for Indian families.
          </span>
        </div>
      </div>
    </footer>
  );
}