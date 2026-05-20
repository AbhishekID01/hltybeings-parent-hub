// Screen-Free Activities — mapped to biological systems.
export type BioSystem =
  | "Sympathetic-Parasympathetic (SNS/PNS)"
  | "Endocrine / Dopamine"
  | "Sleep & Circadian"
  | "Nutrition & Gut"
  | "Vagal Tone"
  | "Movement & Vestibular"
  | "Cognitive & Attention";

export type AgeBand = "3-6" | "7-10" | "11-13" | "14-17";

export type Activity = {
  id: string;
  title: string;
  system: BioSystem;
  ageBands: AgeBand[];
  duration: string;
  why: string;
  how: string;
  tags: string[];
};

export const activities: readonly Activity[] = [
  {
    id: "ACT-001",
    title: "Box-breathing relay (4-4-4-4)",
    system: "Sympathetic-Parasympathetic (SNS/PNS)",
    ageBands: ["7-10", "11-13", "14-17"],
    duration: "5 min",
    why: "Slow exhalation activates the vagus nerve and shifts the body from fight/flight to rest/digest.",
    how: "Inhale 4s → hold 4s → exhale 4s → hold 4s. Repeat 4 rounds. Trace a square in the air.",
    tags: ["calming", "anytime", "free"],
  },
  {
    id: "ACT-002",
    title: "Cold-water face splash",
    system: "Vagal Tone",
    ageBands: ["7-10", "11-13", "14-17"],
    duration: "2 min",
    why: "Triggers the mammalian dive reflex — instantly lowers heart rate via the vagus nerve.",
    how: "Splash cold water on cheeks/forehead 3×. Use after a meltdown or before homework.",
    tags: ["reset", "stress", "free"],
  },
  {
    id: "ACT-003",
    title: "Sunlight-on-skin morning walk",
    system: "Sleep & Circadian",
    ageBands: ["3-6", "7-10", "11-13", "14-17"],
    duration: "10 min",
    why: "Morning sunlight anchors melatonin release ~14 hours later — the #1 sleep upgrade.",
    how: "Within 60 min of waking, walk outside without sunglasses. No phones.",
    tags: ["sleep", "outdoor", "daily"],
  },
  {
    id: "ACT-004",
    title: "Protein-first breakfast plate",
    system: "Nutrition & Gut",
    ageBands: ["3-6", "7-10", "11-13", "14-17"],
    duration: "15 min",
    why: "30g protein at breakfast stabilises dopamine + blood sugar, reducing afternoon screen-craving.",
    how: "Eggs + curd + nuts + fruit. Skip cereal/juice. Build the plate together.",
    tags: ["nutrition", "morning", "dopamine"],
  },
  {
    id: "ACT-005",
    title: "Barefoot grass standing",
    system: "Vagal Tone",
    ageBands: ["3-6", "7-10", "11-13"],
    duration: "5 min",
    why: "Sensory grounding regulates the nervous system and reduces cortisol within minutes.",
    how: "Stand barefoot on grass/soil. Notice 5 things you can hear. No talking.",
    tags: ["outdoor", "grounding", "calm"],
  },
  {
    id: "ACT-006",
    title: "Humming + gargling drill",
    system: "Vagal Tone",
    ageBands: ["3-6", "7-10", "11-13", "14-17"],
    duration: "3 min",
    why: "Vibration of the vocal cords directly stimulates the vagus nerve.",
    how: "Hum a long 'Mmmm' for 30s × 3. Then gargle warm water for 30s × 2.",
    tags: ["calming", "indoor", "free"],
  },
  {
    id: "ACT-007",
    title: "Bilateral throw-and-catch",
    system: "Movement & Vestibular",
    ageBands: ["3-6", "7-10", "11-13"],
    duration: "10 min",
    why: "Cross-body movement integrates left/right brain hemispheres and improves focus.",
    how: "Toss a ball back and forth, switching hands every 10 catches.",
    tags: ["focus", "outdoor", "active"],
  },
  {
    id: "ACT-008",
    title: "Dopamine-fast walk (no phone, no music)",
    system: "Endocrine / Dopamine",
    ageBands: ["11-13", "14-17"],
    duration: "20 min",
    why: "Lets baseline dopamine recover after high-stimulation screens. Boredom is the cure.",
    how: "Walk for 20 min with no input. Notice what your brain does in minutes 8–15.",
    tags: ["dopamine", "reset", "teen"],
  },
  {
    id: "ACT-009",
    title: "Wall-sit + counting backwards",
    system: "Cognitive & Attention",
    ageBands: ["7-10", "11-13", "14-17"],
    duration: "3 min",
    why: "Mild physical load + working memory task strengthens prefrontal control.",
    how: "Hold wall-sit 60s while counting from 100 by 7s. Repeat 2×.",
    tags: ["focus", "indoor", "quick"],
  },
  {
    id: "ACT-010",
    title: "Garden-to-plate snack",
    system: "Nutrition & Gut",
    ageBands: ["3-6", "7-10", "11-13"],
    duration: "20 min",
    why: "Soil microbes + fresh fibre feed gut bacteria that produce 90% of the body's serotonin.",
    how: "Pick mint/curry leaves/tomato → wash → eat with curd. Even one plant pot works.",
    tags: ["gut", "outdoor", "family"],
  },
  {
    id: "ACT-011",
    title: "10-minute spin & balance",
    system: "Movement & Vestibular",
    ageBands: ["3-6", "7-10"],
    duration: "10 min",
    why: "Vestibular input wires the cerebellum and reduces sensory-seeking screen behaviour.",
    how: "Spin 5×, stop, balance on one leg 10s. Cartwheels, rolls, hangs.",
    tags: ["young-kids", "active", "outdoor"],
  },
  {
    id: "ACT-012",
    title: "Wind-down body scan (lights off)",
    system: "Sleep & Circadian",
    ageBands: ["7-10", "11-13", "14-17"],
    duration: "8 min",
    why: "Lowers core temperature and sympathetic tone — falls asleep ~15 min faster on average.",
    how: "Lights off. Lie down. Tense + release each muscle group from toes to forehead.",
    tags: ["sleep", "evening", "calm"],
  },
];

export const SYSTEMS: BioSystem[] = [
  "Sympathetic-Parasympathetic (SNS/PNS)",
  "Endocrine / Dopamine",
  "Sleep & Circadian",
  "Nutrition & Gut",
  "Vagal Tone",
  "Movement & Vestibular",
  "Cognitive & Attention",
];
