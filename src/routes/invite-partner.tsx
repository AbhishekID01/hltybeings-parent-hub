import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Heart,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Users,
  Copy,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/site/Reveal";
import { partnerInviteLink } from "@/lib/links";

export const Route = createFileRoute("/invite-partner")({
  head: () => ({
    meta: [
      { title: "Invite your partner — same plan, same coach | HLTYBeings" },
      {
        name: "description",
        content:
          "Add your spouse or co-parent to your Family or Family+ plan at no extra cost. Same WhatsApp room, same coach, both parents on the same page.",
      },
      { property: "og:title", content: "Invite your partner — both parents, one plan" },
      {
        property: "og:description",
        content:
          "Add your spouse or co-parent to your HLTYBeings plan at no extra cost. Same coach, same WhatsApp room.",
      },
    ],
  }),
  component: InvitePartnerPage,
});

const BENEFITS = [
  {
    icon: MessageCircle,
    title: "Same WhatsApp room",
    body: "Coach replies go to both of you. No more 'wait, what did the coach say again?' between parents.",
  },
  {
    icon: Heart,
    title: "Both parents aligned",
    body: "When dad and mom say the same thing at the same time, kids stop searching for the gap. This alone changes everything.",
  },
  {
    icon: Users,
    title: "No extra cost",
    body: "Your subscription already covers both of you. We just need your partner's WhatsApp number to add them.",
  },
];

function InvitePartnerPage() {
  const [partnerName, setPartnerName] = useState("");
  const [plan, setPlan] = useState("Family");

  const inviteLink = partnerInviteLink({ plan, partnerName });
  const shareText =
    `Hey, I joined HLTYBeings (the parenting coach on WhatsApp). ` +
    `They let both parents share the same plan — want me to add you? ` +
    `Read what it is first: https://hltybeings.com`;

  return (
    <main className="bg-background">
      {/* HERO */}
      <section className="bg-hero-gradient">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-mint-foreground shadow-sm">
              <Heart className="size-3.5 fill-current" /> Family & Family+ perk · No extra cost
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Add your partner to your plan — <span className="text-brand-gradient">free</span>.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
              Both parents in the same WhatsApp coaching room. Same coach, same scripts, same plan.
              When you and your partner are aligned, kids stop testing the gap.
            </p>
          </Reveal>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 60}>
              <div className="h-full rounded-3xl border-2 border-border/60 bg-card p-6">
                <div className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <b.icon className="size-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INVITE FORM */}
      <section className="bg-mesh-soft">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <div className="rounded-3xl border-2 border-primary/30 bg-card p-6 shadow-pop sm:p-8">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Send your partner the invite
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We'll add them to your existing WhatsApp coaching room within 1 working day.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <Label className="text-sm font-semibold">Your current plan</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["Family (₹499/mo)", "Family+ (₹1,999/mo)", "Annual Saver"].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPlan(p)}
                        className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition ${
                          plan === p
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-foreground hover:border-primary/40"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="partnerName" className="text-sm font-semibold">
                    Partner's first name <span className="text-muted-foreground font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="partnerName"
                    placeholder="e.g. Priya"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    maxLength={50}
                    className="mt-1.5 h-11"
                  />
                </div>

                <Button asChild size="lg" className="w-full gap-2 rounded-full font-semibold">
                  <a href={inviteLink} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-4" /> Add partner via WhatsApp
                  </a>
                </Button>

                <div className="rounded-2xl border-2 border-dashed border-border p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Or forward this to your partner
                  </p>
                  <p className="mt-2 text-sm italic text-foreground/80">"{shareText}"</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 gap-2 rounded-full"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(shareText);
                        toast.success("Copied — paste it to your partner");
                      } catch {
                        toast.error("Couldn't copy. Please try manually.");
                      }
                    }}
                  >
                    <Copy className="size-3.5" /> Copy invite text
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Not on a plan yet?{" "}
              <Link to="/plans" className="font-bold text-primary hover:underline">
                See plans <ArrowRight className="ml-0.5 inline size-3.5" />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
