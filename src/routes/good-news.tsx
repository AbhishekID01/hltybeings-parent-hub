import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonStub } from "@/components/site/ComingSoonStub";

export const Route = createFileRoute("/good-news")({
  head: () => ({
    meta: [
      { title: "Good News Weekly — hopeful parenting wins | HLTYBeings" },
      {
        name: "description",
        content:
          "Every Friday, 3 hopeful stories: a teen who quit gaming, a school that worked, a study that brings hope. Balance the danger feed.",
      },
      { property: "og:title", content: "Good News Weekly — the antidote to doomscrolling" },
      {
        property: "og:description",
        content:
          "Real wins. Real research. Real parents who turned it around. Every Friday.",
      },
    ],
  }),
  component: () => (
    <ComingSoonStub
      feature="Good News Weekly"
      emoji="✨"
      launchLabel="this month"
      tagline="A 100% danger-feed makes parents quit. Every Friday we send 3 wins, 1 hopeful study, and one parent's real story — so you stay in the fight without burning out."
      bullets={[
        '"Good Things" digest every Friday: 3 wins (a teen quit gaming, a school banned phones, a real reset worked)',
        "Parent of the Week — anonymized story from our community ('Priya in Pune got her 14yo off Free Fire in 21 days')",
        "1 hopeful research drop / month: dopamine recovery is real, family meals reduce risk, etc.",
      ]}
      memberNote="Family members get the full Friday digest. Free tier sees 1 story per month."
      founderNote="The danger work is heavy. This is the antidote. — Team HLTYBeings"
    />
  ),
});
