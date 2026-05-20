// Silly, kid-friendly jokes for read-aloud time.
export type Joke = {
  id: string;
  category: "Animals" | "School" | "Food" | "Space" | "Knock-knock" | "Why-did";
  setup: string;
  punchline: string;
};

export const jokes: readonly Joke[] = [
  // Space (your example included)
  { id: "J-001", category: "Space", setup: "Why did the cow go to space?", punchline: "Because she wanted to see the moooon!" },
  { id: "J-002", category: "Space", setup: "How do you organise a party in space?", punchline: "You planet." },
  { id: "J-003", category: "Space", setup: "What do astronauts eat for breakfast?", punchline: "Nothing — they're already stuffed from launch!" },
  { id: "J-004", category: "Space", setup: "Why didn't the sun go to college?", punchline: "Because it already had a million degrees." },
  { id: "J-005", category: "Space", setup: "What's an astronaut's favourite key on the keyboard?", punchline: "The space bar." },

  // Animals
  { id: "J-006", category: "Animals", setup: "Why don't elephants use computers?", punchline: "They're afraid of the mouse!" },
  { id: "J-007", category: "Animals", setup: "What do you call a fish wearing a crown?", punchline: "Your royal hi-ness." },
  { id: "J-008", category: "Animals", setup: "Why did the chicken join a band?", punchline: "Because it had the drumsticks!" },
  { id: "J-009", category: "Animals", setup: "What do you call a sleeping bull?", punchline: "A bulldozer." },
  { id: "J-010", category: "Animals", setup: "Why are frogs so happy?", punchline: "They eat whatever bugs them." },
  { id: "J-011", category: "Animals", setup: "What do you call a bear with no teeth?", punchline: "A gummy bear." },

  // School
  { id: "J-012", category: "School", setup: "Why was the maths book sad?", punchline: "It had too many problems." },
  { id: "J-013", category: "School", setup: "Why did the pencil go to the doctor?", punchline: "Because it was feeling a little dull." },
  { id: "J-014", category: "School", setup: "What did the zero say to the eight?", punchline: "Nice belt!" },
  { id: "J-015", category: "School", setup: "Why did the teacher wear sunglasses to class?", punchline: "Because her students were so bright." },
  { id: "J-016", category: "School", setup: "What's a snake's favourite subject?", punchline: "Hiss-tory." },

  // Food
  { id: "J-017", category: "Food", setup: "Why did the cookie go to the doctor?", punchline: "Because it was feeling crummy." },
  { id: "J-018", category: "Food", setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese." },
  { id: "J-019", category: "Food", setup: "Why did the banana go to the hospital?", punchline: "It wasn't peeling well." },
  { id: "J-020", category: "Food", setup: "What did the grape do when it got stepped on?", punchline: "It let out a little wine." },
  { id: "J-021", category: "Food", setup: "Why don't eggs tell jokes?", punchline: "They'd crack each other up." },

  // Knock-knock
  { id: "J-022", category: "Knock-knock", setup: "Knock knock. Who's there? Lettuce. Lettuce who?", punchline: "Lettuce in, it's cold out here!" },
  { id: "J-023", category: "Knock-knock", setup: "Knock knock. Who's there? Boo. Boo who?", punchline: "Don't cry, it's only a joke!" },
  { id: "J-024", category: "Knock-knock", setup: "Knock knock. Who's there? Tank. Tank who?", punchline: "You're welcome!" },
  { id: "J-025", category: "Knock-knock", setup: "Knock knock. Who's there? Cows go. Cows go who?", punchline: "No, cows go MOO!" },

  // Why-did
  { id: "J-026", category: "Why-did", setup: "Why did the bicycle fall over?", punchline: "Because it was two-tyred." },
  { id: "J-027", category: "Why-did", setup: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field." },
  { id: "J-028", category: "Why-did", setup: "Why did the computer go to the doctor?", punchline: "It had a virus." },
  { id: "J-029", category: "Why-did", setup: "Why did the man put his money in the freezer?", punchline: "He wanted cold hard cash." },
  { id: "J-030", category: "Why-did", setup: "Why did the tomato turn red?", punchline: "Because it saw the salad dressing!" },
];
