import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonStub } from "@/components/site/ComingSoonStub";

export const Route = createFileRoute("/trends/radar")({
  head: () => ({
    meta: [
      { title: "Trend Radar — early-warning for new viral challenges | HLTYBeings" },
      {
        name: "description",
        content:
          "Weekly alerts the moment a dangerous viral challenge or scam reaches Indian and global teen circles. New + resurfacing threats, every Tuesday.",
      },
      { property: "og:title", content: "Trend Radar — early warning for parents" },
      {
        property: "og:description",
        content:
          "1 new threat + 1 resurfacing threat every Tuesday. Monthly trend report PDF.",
      },
    ],
  }),
  component: () => (
    <ComingSoonStub
      feature="Trend Radar"
      emoji="📡"
      launchLabel="this month"
      tagline="Every Tuesday, before your child's school WhatsApp group hears about it: 1 new viral threat + 1 resurfacing one. Monthly PDF report by age band."
      bullets={[
        "Tuesday alert: 1 new + 1 resurfacing challenge, with a parent script",
        'A "Resurfacing" tag flags old dangers (Blue Whale, Momo, Skull Breaker) when they come back with new names',
        "Monthly Trend Report PDF — top 5 spreading dangers, sorted by age band (6–9, 10–13, 14–17)",
      ]}
      memberNote="Already a Family member? You'll get this automatically — no extra signup."
      founderNote="We've been tracking 60+ live trends across India, US and UK schools. The radar is being polished — alerts go out the moment we ship. — Team HLTYBeings"
    />
  ),
});
