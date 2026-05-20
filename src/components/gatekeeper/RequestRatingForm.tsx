import { useState } from "react";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { gatekeeperRequestLink } from "@/lib/links";
import { toast } from "sonner";

const schema = z.object({
  parentName: z.string().trim().min(1, "Your name is required").max(80),
  email: z.string().trim().email("Valid email required").max(255),
  childAge: z.coerce.number().int().min(5).max(18),
  itemType: z.enum(["show", "game", "app", "book"]),
  itemName: z.string().trim().min(1, "Item name required").max(120),
  whereSeen: z.string().trim().max(200).default(""),
  urgency: z.enum(["this-week", "this-month", "curious"]),
});

export function RequestRatingForm() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const result = schema.safeParse(raw);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    window.open(gatekeeperRequestLink(result.data), "_blank", "noopener,noreferrer");
    toast.success("We rate 10 new items every Thursday", {
      description: "Family+ members get priority — yours is in the queue.",
    });
    setTimeout(() => setSubmitting(false), 1500);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border-2 border-primary/30 bg-primary-soft/30 p-6 shadow-pop sm:p-7"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-primary">Request a rating</p>
      <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
        Can't find a show, game, or app?
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us what to rate next. We add 10 new items every Thursday.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-foreground">
          Your name
          <Input name="parentName" required maxLength={80} className="mt-1" />
        </label>
        <label className="text-xs font-semibold text-foreground">
          Email
          <Input name="email" type="email" required maxLength={255} className="mt-1" />
        </label>
        <label className="text-xs font-semibold text-foreground">
          Child age (5–18)
          <Input name="childAge" type="number" min={5} max={18} required className="mt-1" />
        </label>
        <label className="text-xs font-semibold text-foreground">
          Type
          <select
            name="itemType"
            required
            className="mt-1 flex h-9 w-full rounded-md border border-input bg-card px-3 text-sm shadow-sm"
          >
            <option value="show">Show / Movie</option>
            <option value="game">Game</option>
            <option value="app">App</option>
            <option value="book">Book</option>
          </select>
        </label>
        <label className="text-xs font-semibold text-foreground sm:col-span-2">
          What's it called?
          <Input name="itemName" required maxLength={120} className="mt-1" placeholder="e.g. Roblox Brookhaven" />
        </label>
        <label className="text-xs font-semibold text-foreground sm:col-span-2">
          Where did your child see it? (optional)
          <Input name="whereSeen" maxLength={200} className="mt-1" placeholder="School friend, YouTube ad, Insta…" />
        </label>
        <label className="text-xs font-semibold text-foreground sm:col-span-2">
          How urgent?
          <select
            name="urgency"
            required
            className="mt-1 flex h-9 w-full rounded-md border border-input bg-card px-3 text-sm shadow-sm"
          >
            <option value="this-week">Need it this week</option>
            <option value="this-month">This month is fine</option>
            <option value="curious">Just curious</option>
          </select>
        </label>
      </div>

      <Button type="submit" disabled={submitting} className="mt-5 w-full gap-2 rounded-full font-bold">
        <MessageCircle className="size-4" />
        {submitting ? "Sent" : "Send request via WhatsApp"}
      </Button>
      <p className="mt-2 text-[11px] text-muted-foreground">
        We open WhatsApp with the request prefilled — review before sending.
      </p>
    </form>
  );
}
