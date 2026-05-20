// 7-Day Reset Challenge — structured plan to reduce screen time + build habits.
export type ChallengeDay = {
  day: number;
  title: string;
  focus: string;
  morning: string;
  afternoon: string;
  evening: string;
  scienceWhy: string;
  parentNote: string;
};

export const resetChallenge: readonly ChallengeDay[] = [
  {
    day: 1,
    title: "Baseline & buy-in",
    focus: "No new rules. Just observe.",
    morning: "10 min sunlight walk together (no phones).",
    afternoon: "Track every screen pickup on paper — kid does their own.",
    evening: "Family meeting: share what we noticed. No judgement.",
    scienceWhy: "Self-monitoring alone reduces target behaviour by ~25% (Hawthorne effect).",
    parentNote: "Today is awareness, not punishment. Resist the urge to lecture.",
  },
  {
    day: 2,
    title: "Phones out of bedrooms",
    focus: "Sleep-first reset.",
    morning: "Protein breakfast (eggs/curd/nuts). No juice.",
    afternoon: "20 min outdoor play before homework.",
    evening: "Phones charge in kitchen by 9 pm. Books only in bedroom.",
    scienceWhy: "Removing phone from bedroom = average 47 extra min of sleep (Stanford).",
    parentNote: "Charge yours in the kitchen first. Don't ask kids to do what you won't.",
  },
  {
    day: 3,
    title: "Replace, don't restrict",
    focus: "What goes IN matters more than what goes OUT.",
    morning: "Box breathing 4-4-4-4 (3 rounds).",
    afternoon: "Pick ONE new offline activity from Activities Hub. Try it.",
    evening: "30 min screen-free family time — board game, walk, cook.",
    scienceWhy: "Brains don't tolerate vacuums. New rewarding inputs lock in the change.",
    parentNote: "Let the child pick the activity. Ownership doubles adherence.",
  },
  {
    day: 4,
    title: "Boredom day",
    focus: "Let them be bored.",
    morning: "Dopamine-fast walk: no phone, no music, 20 min.",
    afternoon: "No structured screen time. Allow grumbling.",
    evening: "Cold-water face splash + hum 'Mmmm' for 30s × 3.",
    scienceWhy: "Boredom is the soil where creativity and self-direction grow.",
    parentNote: "By 4 pm they'll invent something. Don't rescue them with a screen.",
  },
  {
    day: 5,
    title: "Social re-connection",
    focus: "In-person beats online.",
    morning: "Walk + 3 things they're grateful for.",
    afternoon: "Invite a friend over OR call grandparents on phone (voice only).",
    evening: "Eat dinner together. No phones at table — adults too.",
    scienceWhy: "Voice + face cues release oxytocin; texts do not.",
    parentNote: "Suggest the friend visit, but don't force it. Plant the seed.",
  },
  {
    day: 6,
    title: "Movement & nature",
    focus: "Bigger dose of outdoor.",
    morning: "1 hr outdoor — park, beach, garden, anything.",
    afternoon: "Cook one meal together using a fresh ingredient.",
    evening: "Body-scan wind-down (8 min, lights off).",
    scienceWhy: "2 hours/week in nature is the threshold for measurable mood improvement (Nature, 2019).",
    parentNote: "Notice their energy and sleep tonight vs Day 1. Tell them what you see.",
  },
  {
    day: 7,
    title: "Family agreement",
    focus: "Lock in the new normal.",
    morning: "Sunlight walk + recap what worked.",
    afternoon: "Write the family screen agreement together. 5 rules max.",
    evening: "Sign it. Stick on the fridge. Celebrate with their favourite meal.",
    scienceWhy: "Written + co-created rules have 3× the adherence of imposed rules.",
    parentNote:
      "Pick 2–3 things from this week that ACTUALLY worked. Don't try to keep all 7. Sustainable beats perfect.",
  },
];
