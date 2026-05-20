import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function NavRow({
  onBack,
  onNext,
  nextDisabled,
}: {
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      {onBack ? (
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="size-4" /> Back
        </Button>
      ) : (
        <span />
      )}
      <Button onClick={onNext} disabled={nextDisabled} className="rounded-full">
        Next <ArrowRight className="size-4" />
      </Button>
    </div>
  );
}

export function HoursPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onChange(Math.max(0, +(value - 0.5).toFixed(1)))}
          aria-label="Decrease"
        >
          –
        </Button>
        <div className="flex-1 rounded-2xl border-2 border-border bg-background py-3 text-center font-display text-2xl font-bold">
          {value}
          <span className="ml-1 text-sm font-medium text-muted-foreground">hrs</span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onChange(Math.min(24, +(value + 0.5).toFixed(1)))}
          aria-label="Increase"
        >
          +
        </Button>
      </div>
    </div>
  );
}

export function ChipGroup({
  options,
  selected,
  onToggle,
  tone = "primary",
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  tone?: "primary" | "berry" | "sun";
}) {
  const activeCls =
    tone === "berry"
      ? "border-berry bg-berry/15 text-berry"
      : tone === "sun"
        ? "border-sun-foreground bg-sun text-sun-foreground"
        : "border-primary bg-primary-soft text-primary";
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-colors ${
              on ? activeCls : "border-border text-muted-foreground hover:border-primary/40"
            }`}
          >
            {on && <CheckCircle2 className="mr-1 inline size-3" />}
            {o}
          </button>
        );
      })}
    </div>
  );
}
