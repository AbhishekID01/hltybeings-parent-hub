import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact HLTYBeings — Get Parent Support on WhatsApp" },
      {
        name: "description",
        content:
          "Start a conversation with HLTYBeings on WhatsApp or send us a message. Parents, schools and partners welcome.",
      },
      { property: "og:title", content: "Contact HLTYBeings — Get Parent Support on WhatsApp" },
      {
        property: "og:description",
        content:
          "Get instant parenting guidance on WhatsApp, or reach our team for partnerships and feedback.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thanks! We'll get back to you soon. 🌱");
    }, 600);
  };

  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[10%] top-12 size-14 blob-2 bg-mint/70 animate-float" />
          <div className="absolute right-[12%] top-16 size-12 blob-3 bg-sun/80 animate-float-slow" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="Get in touch"
            eyebrowTone="primary"
            title={<>Let's build <span className="text-brand-gradient">healthier habits</span></>}
            description="Chat with HLTYBeings on WhatsApp for instant guidance — or send us a message."
          />
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-5">
            {/* WhatsApp CTA card */}
            <Reveal className="lg:col-span-2">
              <div className="relative h-full overflow-hidden rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-sun/50 via-card to-mint/50 p-7 shadow-pop sm:p-8">
                <div className="absolute -right-10 -top-10 size-36 blob-1 bg-primary/15" aria-hidden="true" />
                <div className="relative flex h-full flex-col">
                  <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                    <MessageCircle className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-bold text-foreground">
                    Talk to us on <span className="text-brand-gradient">WhatsApp</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                    Fastest way to get a structured plan. Answer a few simple questions and we'll
                    send back daily, do-able actions.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm font-medium text-foreground">
                    <li className="flex items-center gap-2"><span className="text-mint-foreground">✓</span> Instant response</li>
                    <li className="flex items-center gap-2"><span className="text-mint-foreground">✓</span> Personalised by age</li>
                    <li className="flex items-center gap-2"><span className="text-mint-foreground">✓</span> Daily reminders (optional)</li>
                  </ul>
                  <div className="mt-auto pt-7">
                    <WhatsAppButton className="w-full" label="Start on WhatsApp" />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Contact form */}
            <Reveal className="lg:col-span-3" delay={120}>
              <div className="h-full rounded-3xl border-2 border-border/60 bg-background p-7 shadow-sm sm:p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-sky text-sky-foreground shadow-sm">
                  <Mail className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold text-foreground">
                  Send us a <span className="text-brand-gradient">message</span>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  For partnerships, schools, clinicians or general questions.
                </p>

                <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-semibold">Name</Label>
                      <Input id="name" name="name" required placeholder="Your name" className="rounded-xl border-2 h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-semibold">Email</Label>
                      <Input id="email" name="email" type="email" required placeholder="you@example.com" className="rounded-xl border-2 h-11" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-semibold">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us a bit about why you're reaching out..."
                      className="rounded-xl border-2"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="group w-full gap-2 rounded-full bg-primary font-semibold text-primary-foreground shadow-pop transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto"
                    disabled={submitting}
                  >
                    <Sparkles className="size-4 transition-transform group-hover:rotate-12" />
                    {submitting ? "Sending..." : "Send message"}
                  </Button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
