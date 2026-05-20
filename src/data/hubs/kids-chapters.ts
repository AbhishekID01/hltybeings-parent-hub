// Kids Section — read with your child. Plain, kid-voice explanations.
export type KidChapter = {
  id: string;
  number: number;
  title: string;
  ageHint: string;
  bigIdea: string;
  story: string;
  tryThis: string;
  parentPrompt: string;
};

export const kidChapters: readonly KidChapter[] = [
  {
    id: "KID-1",
    number: 1,
    title: "Your brain is like a puppy",
    ageHint: "Read together, ages 6–10",
    bigIdea: "Your brain wants treats — but too many treats and the puppy stops listening.",
    story:
      "Imagine you got a brand-new puppy. If you give it a biscuit every time it barks, what happens? Soon it barks all the time, just for biscuits. Your brain is the same. Phones and games are the biscuits. Tiny bursts of fun called dopamine. Too many, too fast — and your brain forgets how to enjoy slower fun like books, friends, or playing outside.",
    tryThis: "Tomorrow, do one thing that's slow-fun: build something, draw, run outside. Notice how it feels.",
    parentPrompt: "Ask: 'When does YOUR puppy-brain bark loudest?'",
  },
  {
    id: "KID-2",
    number: 2,
    title: "Why screens steal sleep",
    ageHint: "Ages 7–11",
    bigIdea: "Your body has a sleep-clock. Bright screens trick it into thinking it's still daytime.",
    story:
      "Inside your brain there's a tiny clock that says: 'Sun is going down — time to make sleepy juice (it's called melatonin).' But when you watch a phone in bed, your eyes shout: 'Wait! It's still bright! It must be morning!' So your brain stops the sleepy juice. You feel wide awake at 11 pm — and tired and cranky tomorrow.",
    tryThis: "Try one night: phone out of the room 1 hour before bed. See if you fall asleep faster.",
    parentPrompt: "Ask: 'How do you feel the morning after a late phone night vs an early sleep?'",
  },
  {
    id: "KID-3",
    number: 3,
    title: "Apps are designed to keep you watching",
    ageHint: "Ages 9–13",
    bigIdea: "Smart adults are paid to make sure you can't stop scrolling. It's not your fault — it's a trap.",
    story:
      "TikTok, YouTube and Instagram have huge teams of engineers whose only job is to make sure you scroll for one more minute. Auto-play. Streaks. Notifications. They watch what makes YOU stay and feed you more of it. So when you can't stop — that doesn't mean you're weak. It means the trap works. The good news: once you see the trap, you can step out.",
    tryThis: "Turn off auto-play and notifications today. Notice if it's easier to stop.",
    parentPrompt: "Ask: 'Which app feels hardest to put down? Why?'",
  },
  {
    id: "KID-4",
    number: 4,
    title: "Comparison is a thief",
    ageHint: "Ages 10–14",
    bigIdea: "What you see online is the highlight reel — not real life.",
    story:
      "When you scroll, you see the BEST 3 seconds of 1,000 different lives. The vacation. The perfect skin. The trick shot. You compare your normal Tuesday afternoon to everyone else's best ever moment — and your life looks small. But that's a trick. Their normal Tuesday is just like yours. You're comparing your behind-the-scenes to their movie poster.",
    tryThis: "For one day, before you post or scroll, ask: 'Is this the movie poster, or real life?'",
    parentPrompt: "Ask: 'When is the last time you felt worse after scrolling?'",
  },
  {
    id: "KID-5",
    number: 5,
    title: "Your body is a battery",
    ageHint: "Ages 8–13",
    bigIdea: "Sun, food, sleep and friends charge you up. Doomscrolling drains you.",
    story:
      "You wake up with a battery. Sunlight on your face = charge. Real food (not just chips) = charge. Hugs and friends = charge. Sleep at night = full charge. Scrolling, junk food, late screens = drain. By dinner you can be empty even if you didn't 'do' anything — because the wrong things drained you.",
    tryThis: "Notice what charges YOU. Make a list of your top 3 chargers.",
    parentPrompt: "Share: 'Here's what charges me. What charges you?'",
  },
  {
    id: "KID-6",
    number: 6,
    title: "If something online feels weird — tell someone",
    ageHint: "Ages 8–14",
    bigIdea: "Some adults pretend to be kids. You will not be in trouble for telling.",
    story:
      "Most people online are nice. But a few adults pretend to be kids to trick you into sending photos or meeting up. They'll be SUPER friendly. They'll ask you to keep secrets from your parents. That's the warning sign — a real friend never asks you to hide things from your family. If anyone makes you uncomfortable, even a little — tell us. You are NEVER in trouble for telling. The only mistake is staying silent.",
    tryThis: "Practice saying: 'I need to show you something on my phone' to your parent. Just the words.",
    parentPrompt: "Promise out loud: 'If you ever tell me something scary, my first response will be a hug — not a punishment.'",
  },
];
