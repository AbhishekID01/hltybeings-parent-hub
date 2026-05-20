// Life skills every parent should teach, by age band.
export type AgeBand = "2-3" | "4-5" | "6-7" | "8-9" | "10-12" | "13-15";

export type LifeSkill = {
  id: string;
  band: AgeBand;
  category: "Self-care" | "Safety" | "Money" | "Social" | "Home" | "Body & growing up" | "Mind";
  skill: string;
  what: string;
  sayThis: string;
  whyNow: string;
};

export const AGE_BANDS: AgeBand[] = ["2-3", "4-5", "6-7", "8-9", "10-12", "13-15"];

export const lifeSkills: readonly LifeSkill[] = [
  // 2-3
  { id: "LS-001", band: "2-3", category: "Self-care", skill: "Eat with a spoon", what: "Let them feed themselves — even messy. Hand-eye coordination grows fastest 2–3.", sayThis: "Spoon goes IN, scoop, then UP to mouth. You try.", whyNow: "Independence in eating reduces mealtime power struggles for the next 10 years." },
  { id: "LS-002", band: "2-3", category: "Mind", skill: "Name 4 feelings", what: "Teach happy, sad, angry, scared. Point to faces in books. Mirror your own.", sayThis: "Your face looks SAD. Are you sad mango is finished?", whyNow: "Naming a feeling is the first step to managing it. Lifelong skill." },
  { id: "LS-003", band: "2-3", category: "Home", skill: "Put toys away", what: "One basket, one rule. Sing a clean-up song. Do it WITH them.", sayThis: "Toys sleep in the basket. Let's put them to bed.", whyNow: "Tiny chores at 2 build the 'I can contribute' identity." },
  { id: "LS-004", band: "2-3", category: "Safety", skill: "Stop at the road", what: "Hold hand always. Stop AT the kerb. Look both ways together every time.", sayThis: "STOP. Look left. Look right. Listen. Then walk.", whyNow: "Habit before logic. By 5 it's automatic." },
  { id: "LS-005", band: "2-3", category: "Self-care", skill: "Wash hands properly", what: "Soap, sing happy birthday twice (20 sec), rinse, dry.", sayThis: "Soapy bubbles, sing the song, then clean water.", whyNow: "Halves stomach bugs in toddlers. Backed by WHO." },

  // 4-5
  { id: "LS-006", band: "4-5", category: "Self-care", skill: "Dress themselves", what: "Lay out clothes night before. Buttons & zips can wait — start with pull-on.", sayThis: "Tag goes at the back. Try one leg at a time.", whyNow: "Boosts confidence before school starts." },
  { id: "LS-007", band: "4-5", category: "Social", skill: "Take turns & share", what: "Use a timer for sharing toys. Praise the WAIT, not the giving.", sayThis: "When the timer beeps, it's her turn. Strong waiting!", whyNow: "Cooperation is a stronger predictor of school success than IQ." },
  { id: "LS-008", band: "4-5", category: "Safety", skill: "Say 'NO' loudly to strangers", what: "Practice the loud NO and running to a known adult. Role-play monthly.", sayThis: "If anyone you don't know asks you to come — shout NO and run to me.", whyNow: "Loud voice is the #1 deterrent in stranger danger studies." },
  { id: "LS-009", band: "4-5", category: "Body & growing up", skill: "Name body parts correctly", what: "Use real words — penis, vulva, breasts. No nicknames.", sayThis: "These are private. Only you, your doctor, or me/dad to clean.", whyNow: "Children who know correct names disclose abuse 3× more often." },
  { id: "LS-010", band: "4-5", category: "Mind", skill: "Wait without a screen", what: "Carry a small bag with a book / pencils / fidget for waiting rooms & cars.", sayThis: "Boredom is when your brain invents the best ideas.", whyNow: "Tolerating boredom protects the dopamine system." },

  // 6-7
  { id: "LS-011", band: "6-7", category: "Self-care", skill: "Tie shoelaces", what: "Use the bunny-ears method. Practice on a flat shoe at the table.", sayThis: "Bunny ears, cross over, around the tree, pull tight.", whyNow: "Fine motor + patience. Big confidence win." },
  { id: "LS-012", band: "6-7", category: "Safety", skill: "Cross a road alone-style (with you watching)", what: "Pavement → stop → look R, L, R → listen → walk briskly.", sayThis: "I'll watch from here. You decide when it's safe.", whyNow: "Builds judgement before age 8 when independent walks begin." },
  { id: "LS-013", band: "6-7", category: "Money", skill: "Coins & notes — what's bigger", what: "Sort coins together. Play 'shopkeeper' at home with real money.", sayThis: "₹50 buys more than ₹10. Let's count what your snack costs.", whyNow: "Concrete value beats abstract numbers at this age." },
  { id: "LS-014", band: "6-7", category: "Mind", skill: "Tell time on an analog clock", what: "Start with whole hours, then half-past, then quarter-to.", sayThis: "Big hand on 12, little hand on 3 — three o'clock.", whyNow: "Sequencing skill that supports reading and maths." },
  { id: "LS-015", band: "6-7", category: "Home", skill: "Make their own bed", what: "Pillow first, sheet smooth, blanket folded back at top. Demo daily for a week.", sayThis: "Done is better than perfect. You did it yourself.", whyNow: "First completed task of the day = momentum for school." },

  // 8-9
  { id: "LS-016", band: "8-9", category: "Self-care", skill: "Pack their own school bag", what: "Use the next-day timetable taped inside the bag. Check at night, not morning.", sayThis: "Tomorrow is Tuesday. Open the timetable and tell me what we need.", whyNow: "Builds executive function — the brain skill schools never directly teach." },
  { id: "LS-017", band: "8-9", category: "Home", skill: "Cook one easy thing", what: "Eggs, toast, dosa-flip, fruit salad. Knife skills with adult next to them.", sayThis: "Today YOU cook breakfast. I'm only your helper.", whyNow: "Confidence + nutrition agency. Lasts a lifetime." },
  { id: "LS-018", band: "8-9", category: "Safety", skill: "Online safety basics", what: "Three rules: never share school name, never share location, never accept friend requests from strangers.", sayThis: "Your school uniform in a video tells a stranger where to find you.", whyNow: "Most kids start unsupervised online use around now." },
  { id: "LS-019", band: "8-9", category: "Money", skill: "Save for something", what: "Pick one wanted item. Use a clear jar. Decide weekly saving amount.", sayThis: "If you save ₹50 a week, you'll have it in 8 weeks. Worth it?", whyNow: "Delayed gratification predicts adult outcomes more than test scores (Mischel)." },
  { id: "LS-020", band: "8-9", category: "Mind", skill: "Recover from a mistake", what: "Model your own mistakes out loud. Use the line 'I noticed → I felt → I'll try'.", sayThis: "I forgot the milk. I felt frustrated. Tomorrow I'll write it down.", whyNow: "Children copy how YOU handle errors, not what you tell them about errors." },

  // 10-12
  { id: "LS-021", band: "10-12", category: "Home", skill: "Use the washing machine", what: "Sort lights/darks, measure detergent, choose cycle. Two supervised, then solo.", sayThis: "Show me the steps. I'll only step in if asked.", whyNow: "Capability builds responsibility — and reduces invisible mental load on parents." },
  { id: "LS-022", band: "10-12", category: "Body & growing up", skill: "Period / puberty talk", what: "Both parents should be able to talk about it. Boys need this conversation too.", sayThis: "Your body is changing. None of it is shameful. Ask me anything, ever.", whyNow: "Periods can start at 9. Knowledge before the first time = no fear." },
  { id: "LS-023", band: "10-12", category: "Social", skill: "Say no to peer pressure", what: "Give them an exit phrase that blames you: 'My mom will lose it. Sorry, no.'", sayThis: "You can ALWAYS use me as the bad guy. I'll back you up.", whyNow: "Pre-loaded scripts work when emotions are too high to think." },
  { id: "LS-024", band: "10-12", category: "Safety", skill: "Take public transport", what: "Practice route together first. Phone with you, return-trip rehearsed.", sayThis: "Show me how YOU would get home from here.", whyNow: "Independence builds the prefrontal cortex through real decisions." },
  { id: "LS-025", band: "10-12", category: "Mind", skill: "Disagree respectfully", what: "Teach 'I see it differently because…' instead of 'You're wrong'.", sayThis: "I hear you. Tell me the strongest reason for your view.", whyNow: "School debates and family arguments use the same skill." },

  // 13-15
  { id: "LS-026", band: "13-15", category: "Home", skill: "Cook a full meal start to finish", what: "Plan menu, shop, cook, serve, clean. Once a week, their meal.", sayThis: "Wednesday dinner is yours. Budget ₹500. I'll eat whatever you make.", whyNow: "Builds planning, budgeting, and pride in feeding others." },
  { id: "LS-027", band: "13-15", category: "Money", skill: "Read a bank statement", what: "Show your own (one sheet). Explain credits, debits, balance, interest.", sayThis: "This is what money in vs money out looks like. Spot the wasted spend.", whyNow: "Most adults learn this the hard way after their first salary." },
  { id: "LS-028", band: "13-15", category: "Body & growing up", skill: "Consent — both directions", what: "Consent isn't only about sex. Hugs, photos, jokes — all need a yes.", sayThis: "If they hesitate or go quiet, the answer is no. Same goes for you.", whyNow: "Now is when peer norms get set for the next 10 years." },
  { id: "LS-029", band: "13-15", category: "Mind", skill: "Manage their own time", what: "Give them a planner or calendar app. Sunday 10-min review with you.", sayThis: "I won't remind you about the test. Your calendar will.", whyNow: "Outsourced reminding stops working in college. Start now." },
  { id: "LS-030", band: "13-15", category: "Social", skill: "Resolve a conflict in person", what: "Teach: ask to talk → 'I felt X when Y' → listen → agree on next time.", sayThis: "Texting it out makes it worse. Walk over. 5 minutes.", whyNow: "The avoid-and-text pattern hardens fast in teen years." },
];
