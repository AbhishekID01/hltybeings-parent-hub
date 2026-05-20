// Word-for-word scripts for the toughest sentences children say.
export type ToughTopic = {
  id: string;
  category: "Identity" | "Loss & death" | "Family" | "Money" | "Failure" | "Body & puberty" | "News & fear";
  childSays: string;
  ageHint: string;
  dontSay: string;
  saySteadily: string;
  why: string;
  followUp: string;
};

export const toughTopics: readonly ToughTopic[] = [
  {
    id: "TT-001",
    category: "Identity",
    childSays: "I think I like a boy. (from a boy)",
    ageHint: "Any age once they share",
    dontSay: "You're too young to know that.",
    saySteadily: "Thank you for telling me. Whoever you love, I love you. We don't have to figure anything out tonight — I just wanted you to hear me say that first.",
    why: "First reaction is what they remember for life. Acceptance now keeps the door open forever.",
    followUp: "Is there anything you've been worried about telling me?",
  },
  {
    id: "TT-002",
    category: "Identity",
    childSays: "Am I pretty?",
    ageHint: "5+",
    dontSay: "You're the prettiest girl in the world!",
    saySteadily: "You are. And you're also funny, kind, and the only person who tells jokes like you do. Pretty changes — those things stay.",
    why: "Validating without making 'pretty' the whole identity. Names other strengths so beauty isn't the metric.",
    followUp: "What makes someone beautiful, in your opinion?",
  },
  {
    id: "TT-003",
    category: "Loss & death",
    childSays: "Are you going to die?",
    ageHint: "4+",
    dontSay: "Don't be silly, I'm not going anywhere.",
    saySteadily: "Yes — one day, very far away, like everyone. I plan to be here for a very long time. What made you think about that?",
    why: "Honesty + safety + curiosity. Lying creates mistrust the next time it really matters.",
    followUp: "Did something happen today that made you wonder?",
  },
  {
    id: "TT-004",
    category: "Loss & death",
    childSays: "Why did grandma die?",
    ageHint: "4+",
    dontSay: "She went to sleep / God took her.",
    saySteadily: "Her body was very old and stopped working. It's not like sleep — sleep, you wake up. Dying means the body doesn't wake up. We're sad, and we're allowed to be.",
    why: "Avoid 'sleep' or 'went away' — children develop sleep anxiety or wait for return. Clear language = clean grief.",
    followUp: "Do you want to draw a picture of something you remember about her?",
  },
  {
    id: "TT-005",
    category: "Family",
    childSays: "Why are you and dad fighting?",
    ageHint: "Any age",
    dontSay: "Nothing, we're not fighting.",
    saySteadily: "We had a disagreement. Adults disagree sometimes — it's not because of you, and we still love each other and you. We're working it out.",
    why: "Children sense tension. Lying makes them trust their gut LESS. Naming it without details protects them.",
    followUp: "Was there a part that scared you?",
  },
  {
    id: "TT-006",
    category: "Family",
    childSays: "Do you love my brother more?",
    ageHint: "4+",
    dontSay: "Of course not, I love you both equally!",
    saySteadily: "I love you completely — not equally, completely. There's no 'more'. Tell me what made it feel that way today, so I can fix it.",
    why: "'Equal' feels like math. 'Completely' is unconditional. The follow-up shows you take the feeling seriously.",
    followUp: "What's something just-for-us we can do this week?",
  },
  {
    id: "TT-007",
    category: "Money",
    childSays: "Why don't we have what they have?",
    ageHint: "6+",
    dontSay: "Because we're not rich like them.",
    saySteadily: "Different families spend on different things. We choose [travel / education / food]. Their family chose [the thing]. Both are okay. What matters is being grateful for what you do have.",
    why: "Reframes from lack to choice. Removes shame and envy.",
    followUp: "If you had to choose, what would YOU spend on?",
  },
  {
    id: "TT-008",
    category: "Failure",
    childSays: "I'm stupid.",
    ageHint: "Any age",
    dontSay: "No you're not, you're so smart!",
    saySteadily: "You're not stupid. This thing is hard right now. Hard isn't the same as can't. What's the smallest piece of it that we can try together?",
    why: "Praising 'smart' makes failure feel like proof of being un-smart. Praise effort + offer a foothold.",
    followUp: "What did you do today that you're proud of, even small?",
  },
  {
    id: "TT-009",
    category: "Failure",
    childSays: "Everyone hates me.",
    ageHint: "8+",
    dontSay: "That's not true, lots of people love you.",
    saySteadily: "That sounds awful. I believe that's how it FEELS today. Tell me who, and what happened — I'm here.",
    why: "Arguing with the feeling tells them you're not safe to talk to. Validate, then get specifics.",
    followUp: "Was there one moment that hurt the most?",
  },
  {
    id: "TT-010",
    category: "Body & puberty",
    childSays: "What is a period?",
    ageHint: "8+",
    dontSay: "I'll tell you when you're older.",
    saySteadily: "Once a month, a girl's body releases blood from the uterus because it's getting ready for one day being able to grow a baby. It's normal, healthy, and not painful for everyone. Want to see how a pad works?",
    why: "Ages of first period are dropping. Knowing before it happens removes fear and shame for everyone — including boys.",
    followUp: "Anything else you're curious about that the girls/boys at school talk about?",
  },
  {
    id: "TT-011",
    category: "Body & puberty",
    childSays: "Where do babies come from?",
    ageHint: "5+",
    dontSay: "I'll tell you when you're older.",
    saySteadily: "Babies grow in the uterus inside a woman's body. They start when a sperm cell from a man joins an egg cell from a woman. There's a lot more to it — what part did you want to know about?",
    why: "Match the answer to the question. The 'what part?' lets them stay in control of the conversation.",
    followUp: "What made you wonder about that today?",
  },
  {
    id: "TT-012",
    category: "News & fear",
    childSays: "Will there be a war here?",
    ageHint: "6+",
    dontSay: "Don't worry about that, that's not your problem.",
    saySteadily: "I understand why that scared you. Right now, where we live is safe. Lots of grown-ups around the world work full-time to keep it that way. Let's also turn the news off for a bit.",
    why: "Acknowledge → reassure with present-tense facts → reduce input. Vague reassurance without facts feels dismissive.",
    followUp: "What did you hear that worried you?",
  },
];
