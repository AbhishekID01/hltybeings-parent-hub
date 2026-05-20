import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonStub } from "@/components/site/ComingSoonStub";

export const Route = createFileRoute("/culture")({
  head: () => ({
    meta: [
      { title: "Culture Decoder — slang, creators, games, music | HLTYBeings" },
      {
        name: "description",
        content:
          "What your kid is talking about — slang, memes, creators, games, music. Stay culturally fluent without the eye-roll.",
      },
      { property: "og:title", content: "Culture Decoder — speak your kid's language" },
      {
        property: "og:description",
        content:
          "Weekly slang drops, creator briefs, game-of-the-month, meme translator and music check.",
      },
    ],
  }),
  component: () => (
    <ComingSoonStub
      feature="Culture Decoder"
      emoji="🎭"
      launchLabel="this month"
      tagline="Know what 'rizz', 'delulu', 'sigma', 'NPC', and 'cooked' actually mean. Recognise the creators your child watches every day. Spot the games and songs that just hit your house."
      bullets={[
        "Slang of the Week — 5 new terms with meaning, risk-flag, and a casual line you can drop so your kid laughs (not eye-rolls)",
        "Creator Watch + Game of the Month + Music & Lyrics check — what to know in 60 seconds",
        "Meme Translator — 3 viral formats decoded so you actually get it",
      ]}
      memberNote="Family members get the full weekly drops. Free tier sees 2 slang terms / week."
      founderNote="Parents in India, US and UK consistently say: 'I feel illiterate about my kid's world.' This is the fix. — Team HLTYBeings"
    />
  ),
});
