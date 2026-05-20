// Word-for-word parent scripts for everyday situations.
export type ParentTip = {
  id: string;
  situation: string;
  category: "Screen request" | "Meltdown" | "Bedtime" | "Homework" | "Social media" | "Friends & peers";
  ageBands: ("3-6" | "7-10" | "11-13" | "14-17")[];
  dontSay: string;
  saySteadily: string;
  why: string;
};

export const parentTips: readonly ParentTip[] = [
  {
    id: "PT-001",
    situation: "Child asks for one more YouTube video",
    category: "Screen request",
    ageBands: ["3-6", "7-10"],
    dontSay: "No means no! Stop asking!",
    saySteadily:
      "I hear you — it's hard to stop something fun. The screen is done for today. Show me your top 2 picks for tomorrow and I'll save them.",
    why: "Acknowledging the feeling drops the cortisol spike; giving agency over tomorrow protects today's limit.",
  },
  {
    id: "PT-002",
    situation: "After-screen meltdown (anger, tears)",
    category: "Meltdown",
    ageBands: ["3-6", "7-10", "11-13"],
    dontSay: "You're being dramatic over a video!",
    saySteadily:
      "Your body feels really upset right now. That's the dopamine crash — it passes. Want a hug or some cold water on your face first?",
    why: "Naming the biology de-shames the child. Cold water + hug activates the vagus nerve to recover faster.",
  },
  {
    id: "PT-003",
    situation: "Refuses to put phone down at bedtime",
    category: "Bedtime",
    ageBands: ["11-13", "14-17"],
    dontSay: "Give me the phone NOW or it's gone for a week.",
    saySteadily:
      "I'm not taking it as punishment. Phones in the kitchen at 9:30 is the rule for everyone in this house — including me. I'll put mine first.",
    why: "Family-wide rules feel fair. Modelling first removes the power struggle.",
  },
  {
    id: "PT-004",
    situation: "'Everyone in my class has Instagram'",
    category: "Social media",
    ageBands: ["11-13"],
    dontSay: "I don't care what everyone else has.",
    saySteadily:
      "I believe you that it feels that way. Let's call 3 of your friends' parents on speaker right now and find out together. If most have it, we can talk about a real plan with rules.",
    why: "Calls the bluff respectfully and turns peer pressure into a shared parent decision.",
  },
  {
    id: "PT-005",
    situation: "Won't start homework",
    category: "Homework",
    ageBands: ["7-10", "11-13"],
    dontSay: "Just sit down and do it!",
    saySteadily:
      "Looks like your brain is full. 10 minutes outside, no phone, then we start with the easiest subject for 15 minutes. I'll set the timer.",
    why: "Movement + a tiny first task overrides the avoidance response in the prefrontal cortex.",
  },
  {
    id: "PT-006",
    situation: "Found something inappropriate in their search history",
    category: "Social media",
    ageBands: ["11-13", "14-17"],
    dontSay: "I knew I couldn't trust you with a phone.",
    saySteadily:
      "I saw what you searched. I'm not angry — most kids see this stuff. I want to know what you thought when you saw it, so I can help you make sense of it.",
    why: "Curiosity over punishment keeps the door open for the next, harder conversation.",
  },
  {
    id: "PT-007",
    situation: "Best friend was mean online",
    category: "Friends & peers",
    ageBands: ["7-10", "11-13", "14-17"],
    dontSay: "Just block them and move on.",
    saySteadily:
      "That hurts. You don't have to reply tonight. Let's screenshot it, sleep on it, and decide tomorrow if you want to talk to her in person.",
    why: "Pause + in-person resolution beats a reactive text fight every time.",
  },
  {
    id: "PT-008",
    situation: "Younger child is jealous of older sibling's screen time",
    category: "Screen request",
    ageBands: ["3-6", "7-10"],
    dontSay: "When you're 12 you'll get it too. Stop crying.",
    saySteadily:
      "It's not fair-feeling, I know. Your brain at 6 needs different things than hers at 12 — like more outside time. Let's pick our special activity now.",
    why: "Validates feeling, frames difference as a strength, redirects to a positive replacement.",
  },
];
