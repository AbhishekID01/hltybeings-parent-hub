// 9-tile action grids inspired by neurotransmitter "happy chemicals" framing.
// Each tile is a tiny verb-led action that links into our existing hubs.

export type ChemistryKey = "dopamine" | "serotonin" | "oxytocin" | "endorphins" | "brain-rot";

export type ChemistryTile = {
  n: number;
  verb: string;
  phrase: string;
  linkTo?: string;
};

export type ChemistryCard = {
  key: ChemistryKey;
  chemical: string;
  tagline: string;
  blurb: string;
  accentClass: string; // bg color class for header/tile accents
  tileBgClass: string; // soft bg for individual tiles
  numberClass: string; // bg for the number chip
  tiles: ChemistryTile[];
};

export const brainChemistry: readonly ChemistryCard[] = [
  {
    key: "dopamine",
    chemical: "Dopamine",
    tagline: "The motivation molecule",
    blurb:
      "Dopamine drives focus, effort and reward. Short videos hijack it. Small earned wins rebuild it.",
    accentClass: "bg-primary text-primary-foreground",
    tileBgClass: "bg-primary-soft",
    numberClass: "bg-primary text-primary-foreground",
    tiles: [
      { n: 1, verb: "Finish", phrase: "one tiny task before screens", linkTo: "/activities" },
      { n: 2, verb: "Walk", phrase: "20 min phone-free outside", linkTo: "/activities" },
      { n: 3, verb: "Cook", phrase: "one meal together this week", linkTo: "/life-skills" },
      { n: 4, verb: "Track", phrase: "a 7-day off-screen streak", linkTo: "/reset-challenge" },
      { n: 5, verb: "Read", phrase: "10 pages before bed", linkTo: "/library" },
      { n: 6, verb: "Build", phrase: "lego, clay or a paper craft", linkTo: "/playcards" },
      { n: 7, verb: "Learn", phrase: "the dopamine hit science", linkTo: "/science" },
      { n: 8, verb: "Swap", phrase: "Reels for one real hobby", linkTo: "/activities" },
      { n: 9, verb: "Reset", phrase: "with our 14-day plan", linkTo: "/reset-challenge" },
    ],
  },
  {
    key: "serotonin",
    chemical: "Serotonin",
    tagline: "The mood & calm chemical",
    blurb:
      "90% is made in the gut. Sunlight, fibre and steady sleep build it. Sugar and screens drain it.",
    accentClass: "bg-mint text-mint-foreground",
    tileBgClass: "bg-mint/30",
    numberClass: "bg-mint text-mint-foreground",
    tiles: [
      { n: 1, verb: "Sun", phrase: "10 min morning daylight", linkTo: "/activities" },
      { n: 2, verb: "Eat", phrase: "curd, fruit & nuts evening snack", linkTo: "/science" },
      { n: 3, verb: "Sleep", phrase: "same bedtime 5 nights/week", linkTo: "/parent-tips" },
      { n: 4, verb: "Breathe", phrase: "box-breathing 4-4-4-4", linkTo: "/activities" },
      { n: 5, verb: "Journal", phrase: "3 good things at dinner", linkTo: "/life-skills" },
      { n: 6, verb: "Move", phrase: "15 min outdoor play", linkTo: "/activities" },
      { n: 7, verb: "Pray", phrase: "or quiet time, 5 min", linkTo: "/culture" },
      { n: 8, verb: "Cut", phrase: "ultra-processed evening snacks", linkTo: "/science" },
      { n: 9, verb: "Learn", phrase: "the gut-mood connection", linkTo: "/science" },
    ],
  },
  {
    key: "oxytocin",
    chemical: "Oxytocin",
    tagline: "The bonding hormone",
    blurb:
      "Released in safe touch, eye contact and shared rituals. The strongest antidote to screen-isolation.",
    accentClass: "bg-sun text-sun-foreground",
    tileBgClass: "bg-sun/40",
    numberClass: "bg-sun text-sun-foreground",
    tiles: [
      { n: 1, verb: "Hug", phrase: "20 seconds, twice a day", linkTo: "/parent-tips" },
      { n: 2, verb: "Eat", phrase: "one phone-free meal daily", linkTo: "/parent-tips" },
      { n: 3, verb: "Read", phrase: "bedtime story aloud", linkTo: "/library" },
      { n: 4, verb: "Play", phrase: "a board game on Sunday", linkTo: "/playcards" },
      { n: 5, verb: "Walk", phrase: "after-dinner with no phones", linkTo: "/activities" },
      { n: 6, verb: "Cook", phrase: "one recipe together", linkTo: "/life-skills" },
      { n: 7, verb: "Listen", phrase: "without fixing — 10 min", linkTo: "/parent-tips" },
      { n: 8, verb: "Pet", phrase: "the dog, cat or sibling 🐶", linkTo: "/activities" },
      { n: 9, verb: "Ritual", phrase: "Friday family night", linkTo: "/plans" },
    ],
  },
  {
    key: "endorphins",
    chemical: "Endorphins",
    tagline: "The natural high",
    blurb:
      "Released by movement, laughter and mild challenge. Replaces the dopamine spike of doomscrolling.",
    accentClass: "bg-berry text-berry-foreground",
    tileBgClass: "bg-berry/15",
    numberClass: "bg-berry text-berry-foreground",
    tiles: [
      { n: 1, verb: "Run", phrase: "around the block 2x", linkTo: "/activities" },
      { n: 2, verb: "Dance", phrase: "1 song, full energy", linkTo: "/playcards" },
      { n: 3, verb: "Laugh", phrase: "share a joke at dinner", linkTo: "/kids-jokes" },
      { n: 4, verb: "Cycle", phrase: "20 min after school", linkTo: "/activities" },
      { n: 5, verb: "Climb", phrase: "stairs, trees or a wall", linkTo: "/activities" },
      { n: 6, verb: "Skip", phrase: "100 jumps with rope", linkTo: "/activities" },
      { n: 7, verb: "Splash", phrase: "cold water on the face", linkTo: "/activities" },
      { n: 8, verb: "Sport", phrase: "any team game, 30 min", linkTo: "/activities" },
      { n: 9, verb: "Stretch", phrase: "5 min before bed", linkTo: "/activities" },
    ],
  },
  {
    key: "brain-rot",
    chemical: "Brain Rot",
    tagline: "Causes · Consequences · Cures",
    blurb:
      "What hyper-stimulating short-form content does to a developing brain — and how to reverse it.",
    accentClass: "bg-destructive text-destructive-foreground",
    tileBgClass: "bg-destructive/10",
    numberClass: "bg-destructive text-destructive-foreground",
    tiles: [
      { n: 1, verb: "Cause", phrase: "8-second reward loops", linkTo: "/science" },
      { n: 2, verb: "Cause", phrase: "autoplay & infinite scroll", linkTo: "/awareness/dangers" },
      { n: 3, verb: "Cause", phrase: "screens during meals & bed", linkTo: "/parent-tips" },
      { n: 4, verb: "Effect", phrase: "shorter attention span", linkTo: "/awareness/symptoms" },
      { n: 5, verb: "Effect", phrase: "irritability & meltdowns", linkTo: "/awareness/symptoms" },
      { n: 6, verb: "Effect", phrase: "poor sleep & low mood", linkTo: "/science" },
      { n: 7, verb: "Cure", phrase: "14-day dopamine reset", linkTo: "/reset-challenge" },
      { n: 8, verb: "Cure", phrase: "phone-free zones at home", linkTo: "/parent-tips" },
      { n: 9, verb: "Cure", phrase: "swap one Reel for one walk", linkTo: "/activities" },
    ],
  },
];
