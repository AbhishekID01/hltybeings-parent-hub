import type { Challenge } from "@/data/awareness";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { RiskBadge } from "./RiskBadge";
import { EmergencyCallout, ConversationCallout } from "./EmergencyCallout";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageCircle } from "lucide-react";
import { challengeLink } from "@/lib/links";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  if (!children) return null;
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="mt-1 text-sm leading-relaxed text-foreground">{children}</div>
    </div>
  );
}

export function ChallengeDetailSheet({
  challenge,
  open,
  onOpenChange,
}: {
  challenge: Challenge | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        {challenge && (
          <>
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <RiskBadge risk={challenge.risk} />
                {challenge.status && (
                  <span className="rounded-full bg-sun/40 px-2.5 py-0.5 text-[11px] font-semibold text-sun-foreground">
                    {challenge.status}
                  </span>
                )}
                {challenge.category && (
                  <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {challenge.category}
                  </span>
                )}
              </div>
              <SheetTitle className="font-display text-2xl">{challenge.name}</SheetTitle>
              {challenge.aka && (
                <SheetDescription className="text-xs">Also: {challenge.aka}</SheetDescription>
              )}
            </SheetHeader>

            <div className="mt-6 space-y-5">
              {challenge.description && (
                <p className="rounded-2xl bg-muted/60 p-4 text-sm leading-relaxed text-foreground">
                  {challenge.description}
                </p>
              )}

              {challenge.emergencyAction && (
                <EmergencyCallout>{challenge.emergencyAction}</EmergencyCallout>
              )}

              {challenge.conversationStarter && (
                <ConversationCallout>{challenge.conversationStarter}</ConversationCallout>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Platforms">{challenge.platforms}</Field>
                <Field label="Age most at risk">{challenge.ageMostAtRisk}</Field>
                <Field label="Peak period">{challenge.peakPeriod}</Field>
                <Field label="Spread method">{challenge.spreadMethod}</Field>
              </div>

              <Field label="What kids search or say">{challenge.kidsSearch}</Field>
              <Field label="Warning signs">{challenge.warningSigns}</Field>
              <Field label="Physical evidence">{challenge.physicalEvidence}</Field>
              <Field label="Why it's dangerous">{challenge.whyDangerous}</Field>
              <Field label="Medical consequence">{challenge.medicalConsequence}</Field>
              <Field label="Known deaths / injuries">{challenge.knownDeathsInjuries}</Field>
              <Field label="Related challenges">{challenge.relatedChallenges}</Field>

              {(challenge.source1Url || challenge.source2Url) && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Sources
                  </p>
                  <div className="mt-2 flex flex-col gap-2">
                    {challenge.source1Url && (
                      <a
                        href={challenge.source1Url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        <ExternalLink className="size-3.5" />
                        {challenge.source1 ?? "Source 1"}
                      </a>
                    )}
                    {challenge.source2Url && (
                      <a
                        href={challenge.source2Url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        <ExternalLink className="size-3.5" />
                        {challenge.source2 ?? "Source 2"}
                      </a>
                    )}
                  </div>
                  {challenge.verifiedDate && (
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      Verified {challenge.verifiedDate}
                    </p>
                  )}
                </div>
              )}

              <Button asChild className="w-full gap-2 rounded-full" size="lg">
                <a href={challengeLink(challenge.id)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" /> Send to WhatsApp
                </a>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
