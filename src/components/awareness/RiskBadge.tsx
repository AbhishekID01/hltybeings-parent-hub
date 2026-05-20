import { AlertTriangle, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const RISK_LABEL: Record<number, string> = {
  1: "Low",
  2: "Watch",
  3: "Caution",
  4: "High",
  5: "Critical",
};

const RISK_BG: Record<number, string> = {
  1: "bg-risk-1 text-foreground",
  2: "bg-risk-2 text-foreground",
  3: "bg-risk-3 text-foreground",
  4: "bg-risk-4 text-white",
  5: "bg-risk-5 text-white",
};

export function RiskBadge({
  risk,
  size = "md",
  showLabel = true,
}: {
  risk: number | null | undefined;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}) {
  if (!risk) return null;
  const Icon = risk >= 4 ? AlertTriangle : ShieldCheck;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider shadow-sm",
        RISK_BG[risk],
        size === "sm" && "px-2 py-0.5 text-[10px]",
        size === "md" && "px-2.5 py-1 text-xs",
        size === "lg" && "px-3 py-1.5 text-sm",
      )}
    >
      <Icon className="size-3" />
      Risk {risk}
      {showLabel && <span className="opacity-90">· {RISK_LABEL[risk]}</span>}
    </span>
  );
}

const LEVEL_LABEL: Record<string, string> = {
  L: "Low",
  M: "Medium",
  H: "High",
  P: "Peak",
  "-": "—",
};

const LEVEL_BG: Record<string, string> = {
  L: "bg-risk-1/70 text-foreground",
  M: "bg-risk-3/70 text-foreground",
  H: "bg-risk-4/85 text-white",
  P: "bg-risk-5 text-white",
  "-": "bg-muted text-muted-foreground/70",
};

export function LevelChip({ level }: { level: string }) {
  const v = (level ?? "-").toUpperCase();
  return (
    <span
      className={cn(
        "inline-grid h-7 min-w-7 place-items-center rounded-md px-2 text-[11px] font-bold uppercase tracking-wider",
        LEVEL_BG[v] ?? LEVEL_BG["-"],
      )}
      title={LEVEL_LABEL[v]}
    >
      {v}
    </span>
  );
}
