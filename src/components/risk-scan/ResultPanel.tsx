import { AlertTriangle } from "lucide-react";
import type { RiskScanResult } from "@/actions/risk-scan.functions";

const BAND_STYLES: Record<string, { wrap: string; chip: string }> = {
  Green: {
    wrap: "from-mint to-mint/40 border-mint-foreground/30",
    chip: "bg-mint-foreground/15 text-mint-foreground",
  },
  Amber: {
    wrap: "from-sun to-sun/40 border-sun-foreground/30",
    chip: "bg-sun-foreground/15 text-sun-foreground",
  },
  Red: {
    wrap: "from-berry/80 to-berry/50 border-berry/40 text-primary-foreground",
    chip: "bg-background/30 text-primary-foreground",
  },
};

export function ResultCard({ result }: { result: RiskScanResult }) {
  const styles = BAND_STYLES[result.band] ?? BAND_STYLES.Amber;
  return (
    <div className={`rounded-3xl border-2 bg-gradient-to-br p-6 sm:p-8 ${styles.wrap}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${styles.chip}`}>
            {result.band} band
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {result.headline}
          </h2>
        </div>
        <div className="text-right">
          <div className="font-display text-5xl font-bold sm:text-6xl">{result.score}</div>
          <div className="text-xs font-bold uppercase tracking-wider opacity-80">/ 100 risk</div>
        </div>
      </div>
      <p className="mt-4 text-base leading-relaxed sm:text-lg">{result.summary}</p>

      {result.topRisks?.length > 0 && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {result.topRisks.map((r, i) => (
            <div
              key={i}
              className="rounded-2xl border-2 border-current/20 bg-background/50 p-4 text-foreground backdrop-blur"
            >
              <div className="text-sm font-bold">{r.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{r.why}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ActionsList({ result }: { result: RiskScanResult }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-xl font-bold">Your 3 next actions</h3>
      <ol className="space-y-3">
        {result.actions.map((a, i) => (
          <li key={i} className="flex gap-4 rounded-2xl border-2 border-border bg-card p-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
              {i + 1}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold leading-tight">{a.title}</h4>
                <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-mint-foreground">
                  Start: {a.whenToStart}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{a.how}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function WatchForList({ result }: { result: RiskScanResult }) {
  if (!result.watchFor?.length) return null;
  return (
    <div className="rounded-2xl border-2 border-dashed border-border p-5">
      <h3 className="flex items-center gap-2 font-display text-base font-bold">
        <AlertTriangle className="size-4 text-sun-foreground" /> Watch for these in the next 2 weeks
      </h3>
      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
        {result.watchFor.map((w, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-primary">•</span>
            {w}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Default export bundles all three together so React.lazy can fetch the
// result UI as a single chunk only after the parent submits the scan.
export default function ResultPanel({ result }: { result: RiskScanResult }) {
  return (
    <>
      <ResultCard result={result} />
      <ActionsList result={result} />
      <WatchForList result={result} />
    </>
  );
}
