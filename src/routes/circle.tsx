import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonStub } from "@/components/site/ComingSoonStub";

export const Route = createFileRoute("/circle")({
  head: () => ({
    meta: [
      { title: "Parent Circle — global community of parents like you | HLTYBeings" },
      {
        name: "description",
        content:
          "Country + age cohort rooms (India · 13–15yo, US · 10–12yo, Global · Gaming) + live monthly Parent Circle calls. You're not the only one figuring this out.",
      },
      { property: "og:title", content: "Parent Circle — you're not alone" },
      {
        property: "og:description",
        content:
          "Private rooms by country and age band. Live monthly calls. Founder AMA for Family+ members.",
      },
    ],
  }),
  component: () => (
    <ComingSoonStub
      feature="Parent Circle"
      emoji="👥"
      launchLabel="this month"
      tagline="Private WhatsApp / Telegram rooms grouped by your country + your child's age band. Live monthly Parent Circle call. Founder AMA for Family+ members."
      bullets={[
        'Country + age cohort rooms — "India · 13–15yo", "US · 10–12yo", "Global · Teen Girls", "Global · Gaming Concerns"',
        "Live monthly Parent Circle call (60 min, expert + 8–10 parents). Recording for paid members.",
        "Founder AMA every month — Family+ only. Bring your hardest question.",
      ]}
      memberNote="Family = 1 room. Family+ = all rooms + live call + Founder AMA. Annual = same as Family+ with continuity."
      founderNote="The single biggest churn-killer we've measured: parents who join 2 active rooms stay 60% longer. — Team HLTYBeings"
    />
  ),
});
