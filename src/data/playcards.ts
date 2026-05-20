export type DeckId = "gaming-reset" | "screen-free-hour" | "family-challenges" | "mood-checkins";
export type AgeBand = "6–9" | "10–13" | "14–17" | "All";

export interface Playcard {
  id: string;
  deck: DeckId;
  title: string;
  action: string;          // front of card — what to do
  why: string;             // back of card — why it works
  emoji: string;
  age: AgeBand;
  difficulty: 1 | 2 | 3;
  minutes: number;
}

export const DECKS: { id: DeckId; name: string; tagline: string; tone: "primary" | "mint" | "sun" | "berry"; emoji: string }[] = [
  { id: "gaming-reset", name: "Gaming Reset", tagline: "Tiny swaps that calm the controller", tone: "primary", emoji: "🎮" },
  { id: "screen-free-hour", name: "Screen-Free Hour", tagline: "60 minutes of unplugged fun", tone: "mint", emoji: "🌿" },
  { id: "family-challenges", name: "Family Challenges", tagline: "Do it together, win together", tone: "sun", emoji: "🏆" },
  { id: "mood-checkins", name: "Mood Check-ins", tagline: "Quick feelings questions for kids", tone: "berry", emoji: "💙" },
];

export const PLAYCARDS: Playcard[] = [
  // Gaming Reset
  { id: "gr-01", deck: "gaming-reset", title: "The 20-minute swap", action: "Swap 20 mins of gaming for a walk around the block — you pick the music.", why: "Short movement breaks reset dopamine and reduce post-game irritability.", emoji: "🚶", age: "10–13", difficulty: 1, minutes: 20 },
  { id: "gr-02", deck: "gaming-reset", title: "Save-point exit", action: "Agree on a 'save and stop' rule before play starts — no mid-match cut-offs.", why: "Predictable endings reduce arguments by 70% in our parent surveys.", emoji: "🎯", age: "All", difficulty: 1, minutes: 5 },
  { id: "gr-03", deck: "gaming-reset", title: "Eyes-on-sky 5", action: "Every 30 min of gaming, look at something far away for 5 deep breaths.", why: "Resets near-focus eye strain and gives the prefrontal cortex a break.", emoji: "👀", age: "All", difficulty: 1, minutes: 1 },
  { id: "gr-04", deck: "gaming-reset", title: "No-game weekday", action: "Pick one weekday this week with zero video games. Plan a fun replacement first.", why: "A clear alternative is the difference between rebellion and routine.", emoji: "📅", age: "10–13", difficulty: 2, minutes: 0 },
  { id: "gr-05", deck: "gaming-reset", title: "Charge somewhere else", action: "Move the console / phone charger out of the bedroom tonight.", why: "Out-of-room devices cut late-night use by 60% within a week.", emoji: "🔌", age: "All", difficulty: 2, minutes: 5 },
  { id: "gr-06", deck: "gaming-reset", title: "Earn-your-screen", action: "Read 20 pages or do 30 min outdoor play before any gaming.", why: "Front-loading non-screen activities reframes screens as dessert, not staple.", emoji: "📖", age: "6–9", difficulty: 2, minutes: 30 },

  // Screen-Free Hour
  { id: "sf-01", deck: "screen-free-hour", title: "Kitchen DJ", action: "Cook one dish together with music on. No phones at the counter.", why: "Cooking builds patience, fine motor and family conversation in one go.", emoji: "🍳", age: "All", difficulty: 1, minutes: 45 },
  { id: "sf-02", deck: "screen-free-hour", title: "Board-game battle", action: "Pull out chess, Uno or carrom. First to 3 wins picks Sunday breakfast.", why: "Real-world play strengthens working memory better than puzzle apps.", emoji: "♟️", age: "All", difficulty: 1, minutes: 60 },
  { id: "sf-03", deck: "screen-free-hour", title: "Sketch your day", action: "Each person draws one thing from today. Share for 2 minutes each.", why: "Drawing helps kids name emotions they can't yet say out loud.", emoji: "🎨", age: "6–9", difficulty: 1, minutes: 30 },
  { id: "sf-04", deck: "screen-free-hour", title: "Balcony botanist", action: "Plant or water something. Notice one new detail aloud.", why: "Nature exposure (even a balcony) lowers cortisol within 10 minutes.", emoji: "🌱", age: "All", difficulty: 1, minutes: 20 },
  { id: "sf-05", deck: "screen-free-hour", title: "Story relay", action: "One person says a sentence. Next person adds one. Build a wild story.", why: "Verbal improv builds narrative thinking and shared memory.", emoji: "📚", age: "6–9", difficulty: 1, minutes: 15 },
  { id: "sf-06", deck: "screen-free-hour", title: "10-min tidy race", action: "Set a 10-min timer — everyone tidies one shared space.", why: "Short, gamified chores teach kids that tasks have endings.", emoji: "🧹", age: "All", difficulty: 1, minutes: 10 },

  // Family Challenges
  { id: "fc-01", deck: "family-challenges", title: "Phone-free dinner — 5 nights", action: "Stack all phones in a basket at dinner for 5 nights this week.", why: "Phone-free meals double the average dinner conversation length.", emoji: "🍽️", age: "All", difficulty: 2, minutes: 30 },
  { id: "fc-02", deck: "family-challenges", title: "10k steps Saturday", action: "Whole family hits 10,000 steps on Saturday. Track aloud at dinner.", why: "Shared targets work better than individual goals for kids under 14.", emoji: "👟", age: "All", difficulty: 2, minutes: 0 },
  { id: "fc-03", deck: "family-challenges", title: "Sunday digital detox", action: "Pick a 4-hour window on Sunday — all family devices in one drawer.", why: "Weekly detoxes give the brain a real reset and model the habit.", emoji: "🔕", age: "All", difficulty: 3, minutes: 240 },
  { id: "fc-04", deck: "family-challenges", title: "Lights-out pact", action: "Everyone — including parents — puts phones away by 9:30pm this week.", why: "Kids copy parent screen behaviour 4x more than parent screen rules.", emoji: "🌙", age: "All", difficulty: 3, minutes: 0 },
  { id: "fc-05", deck: "family-challenges", title: "Skill of the week", action: "Each family member learns one tiny skill (knot, recipe, magic trick).", why: "Mastery hits the same reward circuit as gaming — without the screen.", emoji: "✨", age: "All", difficulty: 2, minutes: 30 },
  { id: "fc-06", deck: "family-challenges", title: "Compliment chain", action: "At bedtime, each person gives one specific compliment to another.", why: "Verbal warmth at bedtime improves sleep quality measurably.", emoji: "💬", age: "All", difficulty: 1, minutes: 5 },

  // Mood Check-ins
  { id: "mc-01", deck: "mood-checkins", title: "Weather report", action: "Ask: 'If your mood was weather, what is it right now?'", why: "Metaphors help kids name feelings they can't label directly.", emoji: "⛅", age: "6–9", difficulty: 1, minutes: 3 },
  { id: "mc-02", deck: "mood-checkins", title: "1-to-10 energy", action: "After gaming, ask: 'Energy level 1 to 10?' Compare across the week.", why: "Quick scales reveal patterns parents otherwise miss.", emoji: "⚡", age: "10–13", difficulty: 1, minutes: 2 },
  { id: "mc-03", deck: "mood-checkins", title: "Brain after-glow", action: "Ask: 'How does your brain feel — wired, calm, fuzzy or tired?'", why: "Naming the after-feeling builds self-awareness, not blame.", emoji: "🧠", age: "10–13", difficulty: 1, minutes: 3 },
  { id: "mc-04", deck: "mood-checkins", title: "Roses & thorns", action: "Each share one good thing (rose) and one tough thing (thorn) from today.", why: "Daily ritual keeps small worries from growing in silence.", emoji: "🌹", age: "All", difficulty: 1, minutes: 10 },
  { id: "mc-05", deck: "mood-checkins", title: "Body scan, 60 sec", action: "'Where do you feel something in your body right now?' Just notice — no fixing.", why: "Body awareness lowers anxiety more reliably than thinking-talk.", emoji: "🫁", age: "10–13", difficulty: 2, minutes: 1 },
  { id: "mc-06", deck: "mood-checkins", title: "Two truths", action: "Share two true things about today — one easy, one harder.", why: "Builds emotional vocabulary without making it 'a serious talk'.", emoji: "💙", age: "14–17", difficulty: 2, minutes: 5 },
];

export const getDeck = (id: DeckId) => DECKS.find((d) => d.id === id);
export const cardsByDeck = (id: DeckId) => PLAYCARDS.filter((c) => c.deck === id);
export const cardById = (id: string) => PLAYCARDS.find((c) => c.id === id);
