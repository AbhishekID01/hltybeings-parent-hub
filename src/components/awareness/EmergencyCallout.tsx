import { AlertTriangle, MessageCircle } from "lucide-react";

export function EmergencyCallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl border-2 border-risk-5/40 bg-risk-5/10 p-4 text-sm">
      <AlertTriangle className="size-5 shrink-0 text-risk-5" />
      <div className="space-y-1">
        <p className="font-bold uppercase tracking-wider text-risk-5">Emergency action</p>
        <p className="leading-relaxed text-foreground">{children}</p>
      </div>
    </div>
  );
}

export function ConversationCallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl border-2 border-primary/30 bg-primary-soft p-4 text-sm">
      <MessageCircle className="size-5 shrink-0 text-primary" />
      <div className="space-y-1">
        <p className="font-bold uppercase tracking-wider text-primary">How to start the talk</p>
        <p className="italic leading-relaxed text-foreground">"{children}"</p>
      </div>
    </div>
  );
}
