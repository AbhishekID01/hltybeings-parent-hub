import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import type { SiteMapCategory } from "@/data/site-map";
import { MapChip } from "./MapChip";

type Props = {
  categories: SiteMapCategory[];
};

/**
 * "Galaxy" mind-map.
 *  - Center hub (HLTYBeings)
 *  - Inner ring of category hubs
 *  - When a category is active, its children fan out along a wide arc that
 *    points away from the center, so they never overlap other branches.
 *  - Inactive branches dim so the active fan owns the canvas.
 */
export function ExploreMindMap({ categories }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const [size, setSize] = useState({ w: 960, h: 760 });
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const w = Math.max(640, e.contentRect.width);
        // Generous height so outer arc has room
        const h = Math.max(740, Math.min(960, w * 0.82));
        setSize({ w, h });
      }
    });
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const cx = size.w / 2;
  const cy = size.h / 2;
  const innerRadius = Math.min(size.w, size.h) * 0.26;

  const nodes = useMemo(
    () =>
      categories.map((cat, i) => {
        const angle = (-Math.PI / 2) + (i * (2 * Math.PI)) / categories.length;
        return {
          cat,
          x: cx + innerRadius * Math.cos(angle),
          y: cy + innerRadius * Math.sin(angle),
          angle,
        };
      }),
    [categories, cx, cy, innerRadius],
  );

  const activeNode = nodes.find((n) => n.cat.id === activeId);

  const handleHubEnter = (id: string) => {
    if (!pinned) setActiveId(id);
  };
  const handleHubLeave = () => {
    if (!pinned) setActiveId(null);
  };
  const handleHubClick = (id: string) => {
    if (pinned && activeId === id) {
      setPinned(false);
      setActiveId(null);
    } else {
      setActiveId(id);
      setPinned(true);
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden rounded-3xl border-2 border-border/60 bg-gradient-to-br from-primary-soft/40 via-background to-accent/10 shadow-inner"
      style={{ height: size.h }}
      onMouseLeave={handleHubLeave}
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-soft/60 blur-3xl" />
      </div>
      {/* Dotted grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" className="text-foreground" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      {/* Connector layer (hubs <-> center) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${size.w} ${size.h}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="conn-active" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {nodes.map(({ cat, x, y }) => {
          const active = activeId === cat.id;
          const dim = activeId && !active;
          const mx = (cx + x) / 2;
          const my = (cy + y) / 2;
          const nx = -(y - cy);
          const ny = x - cx;
          const len = Math.hypot(nx, ny) || 1;
          const curve = 26;
          const px = mx + (nx / len) * curve;
          const py = my + (ny / len) * curve;
          return (
            <path
              key={cat.id}
              d={`M ${cx} ${cy} Q ${px} ${py} ${x} ${y}`}
              fill="none"
              stroke={active ? "url(#conn-active)" : "hsl(var(--border))"}
              strokeWidth={active ? 3 : 1.5}
              strokeLinecap="round"
              className="transition-all duration-300"
              style={{ opacity: dim ? 0.15 : active ? 1 : 0.7 }}
            />
          );
        })}

        {/* Connectors from active hub to its children */}
        {activeNode && (
          <ActiveBranchConnectors
            cx={cx}
            cy={cy}
            hubX={activeNode.x}
            hubY={activeNode.y}
            angle={activeNode.angle}
            count={activeNode.cat.items.length}
            size={size}
          />
        )}
      </svg>

      {/* Center node */}
      <div
        className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-3xl border-2 border-primary bg-background/95 px-5 py-4 shadow-pop backdrop-blur-sm motion-safe:animate-scale-in"
        style={{ left: cx, top: cy }}
      >
        <span className="text-2xl">🧭</span>
        <span className="font-display text-sm font-bold text-foreground">HLTYBeings</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          Explore
        </span>
      </div>

      {/* Category hubs */}
      {nodes.map(({ cat, x, y }) => {
        const active = activeId === cat.id;
        const dim = activeId && !active;
        return (
          <div
            key={cat.id}
            className="absolute z-20"
            style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
          >
            <button
              onMouseEnter={() => handleHubEnter(cat.id)}
              onFocus={() => handleHubEnter(cat.id)}
              onClick={() => handleHubClick(cat.id)}
              className={`group flex items-center gap-2 rounded-2xl border-2 px-3.5 py-2.5 backdrop-blur-sm transition-all duration-300 ${
                active
                  ? "-translate-y-0.5 scale-105 border-primary bg-primary text-primary-foreground shadow-pop"
                  : "border-border bg-background/95 text-foreground hover:-translate-y-0.5 hover:border-primary hover:shadow-pop"
              }`}
              style={{ opacity: dim ? 0.35 : 1, transform: dim ? "scale(0.92) translate(-50%,-50%)" : undefined }}
              aria-expanded={active}
              aria-label={`${cat.label} — ${cat.items.length} pages`}
            >
              <span className="text-xl leading-none">{cat.emoji}</span>
              <span className="text-left">
                <span className="block font-display text-xs font-bold leading-tight">
                  {cat.label.split(" — ")[0]}
                </span>
                <span
                  className={`block text-[10px] font-bold leading-tight ${
                    active ? "text-primary-foreground/85" : "text-muted-foreground"
                  }`}
                >
                  {cat.items.length} pages
                </span>
              </span>
            </button>
          </div>
        );
      })}

      {/* Active branch children (rendered absolutely positioned around canvas) */}
      {activeNode && (
        <ActiveBranchChildren
          cx={cx}
          cy={cy}
          hubX={activeNode.x}
          hubY={activeNode.y}
          angle={activeNode.angle}
          items={activeNode.cat.items}
          size={size}
        />
      )}

      {/* Pin indicator / close */}
      {pinned && activeNode && (
        <button
          onClick={() => {
            setPinned(false);
            setActiveId(null);
          }}
          className="absolute right-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-full border-2 border-border bg-background/95 px-3 py-1.5 text-[11px] font-bold text-foreground shadow-sm backdrop-blur transition hover:border-primary hover:text-primary"
          aria-label="Close active branch"
        >
          <X className="size-3" /> Close {activeNode.cat.label.split(" — ")[0]}
        </button>
      )}

      {/* Hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/85 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
        Hover to peek · click a hub to pin
      </div>
    </div>
  );
}

/* ---------- helpers for the active branch's arc layout ---------- */

function arcPositions(
  hubX: number,
  hubY: number,
  angle: number,
  count: number,
  size: { w: number; h: number },
) {
  // Spread along arc centred on the radial outward direction.
  const spread = Math.min(Math.PI * 1.05, 0.55 + count * 0.14);
  // Distance from hub — bounded by canvas so chips stay inside.
  const baseDist = Math.min(size.w, size.h) * 0.24;
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0 : i / (count - 1) - 0.5; // -0.5..0.5
    const localAngle = angle + t * spread;
    // Stagger radius in 2 tiers to avoid neighbour collision
    const tier = i % 2 === 0 ? 0 : 28;
    const dist = baseDist + tier;
    const x = hubX + Math.cos(localAngle) * dist;
    const y = hubY + Math.sin(localAngle) * dist;
    // Clamp to canvas with 100px margin
    const cx = Math.max(110, Math.min(size.w - 110, x));
    const cy = Math.max(70, Math.min(size.h - 70, y));
    return { x: cx, y: cy, angle: localAngle };
  });
}

function ActiveBranchConnectors({
  cx,
  cy,
  hubX,
  hubY,
  angle,
  count,
  size,
}: {
  cx: number;
  cy: number;
  hubX: number;
  hubY: number;
  angle: number;
  count: number;
  size: { w: number; h: number };
}) {
  void cx;
  void cy;
  const positions = arcPositions(hubX, hubY, angle, count, size);
  return (
    <g>
      {positions.map((p, i) => {
        const mx = (hubX + p.x) / 2;
        const my = (hubY + p.y) / 2;
        return (
          <path
            key={i}
            d={`M ${hubX} ${hubY} Q ${mx} ${my} ${p.x} ${p.y}`}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeOpacity={0.55}
            strokeWidth={1.5}
            strokeLinecap="round"
            className="motion-safe:animate-fade-in"
          />
        );
      })}
    </g>
  );
}

function ActiveBranchChildren({
  cx,
  cy,
  hubX,
  hubY,
  angle,
  items,
  size,
}: {
  cx: number;
  cy: number;
  hubX: number;
  hubY: number;
  angle: number;
  items: SiteMapCategory["items"];
  size: { w: number; h: number };
}) {
  void cx;
  void cy;
  const positions = arcPositions(hubX, hubY, angle, items.length, size);
  return (
    <>
      {items.map((it, i) => {
        const p = positions[i];
        return (
          <div
            key={it.to}
            className="absolute z-30"
            style={{ left: p.x, top: p.y, transform: "translate(-50%, -50%)" }}
          >
            <MapChip item={it} index={i} />
          </div>
        );
      })}
    </>
  );
}
