// AUTO-GENERATED — symptom lookup
export type Symptom = {
  symptom: string; possibleChallenges: readonly string[]; risk: number | null;
  immediateAction: string | null; alsoLookFor: string | null;
};

export const symptoms: readonly Symptom[] = [
  {
    symptom: `Child found unconscious`,
    possibleChallenges: [`Blackout Challenge`, `Chroming`, `Benadryl`, `Galaxy Gas`],
    risk: 5,
    immediateAction: `CALL 911. Start CPR. Check for substances, belts, cans nearby.`,
    alsoLookFor: `Ligatures, aerosol cans, pill bottles, chemical smells, balloons`,
  },
  {
    symptom: `Marks or bruises on neck`,
    possibleChallenges: [`Blackout Challenge`],
    risk: 5,
    immediateAction: `Check breathing. Call 911 if unconscious. Start CPR if needed.`,
    alsoLookFor: `Bloodshot eyes, headaches, locked doors, belts/scarves near bed`,
  },
  {
    symptom: `Burns on hands or arms`,
    possibleChallenges: [`Fire Challenge`, `Deodorant Burn`, `Hot Water`, `Salt & Ice`],
    risk: 5,
    immediateAction: `Cool water 10+ min. ER for burns larger than a coin.`,
    alsoLookFor: `Empty sanitizer/aerosol, lighters, salt residue, burn marks on surfaces`,
  },
  {
    symptom: `Chemical smell on clothes/hands`,
    possibleChallenges: [`Chroming`, `Galaxy Gas`],
    risk: 5,
    immediateAction: `Keep calm (do NOT startle). Call 911. Note substance.`,
    alsoLookFor: `Empty aerosol/paint cans, rags, paint around mouth, deflated balloons`,
  },
  {
    symptom: `Missing medicine from cabinet`,
    possibleChallenges: [`Benadryl Challenge`, `NyQuil Chicken`],
    risk: 5,
    immediateAction: `Poison Control: 1-800-222-1222. Count missing pills.`,
    alsoLookFor: `Empty blister packs, dosing searches, confusion, dilated pupils`,
  },
  {
    symptom: `Damaged school laptop / charger`,
    possibleChallenges: [`Chromebook Challenge`],
    risk: 4,
    immediateAction: `Check for burns. Report to school. Inspect devices.`,
    alsoLookFor: `Coins/paperclips near laptop, scorch marks, fire alarm incidents`,
  },
  {
    symptom: `Severe stomach pain after school`,
    possibleChallenges: [`One Chip Challenge`, `Cinnamon Challenge`],
    risk: 4,
    immediateAction: `Dairy for mouth pain. ER if chest pain/breathing issues.`,
    alsoLookFor: `Spicy chip packaging, cinnamon residue, reaction videos`,
  },
  {
    symptom: `Circular white/red marks on forearms`,
    possibleChallenges: [`Deodorant Burn`, `Salt & Ice Challenge`],
    risk: 3,
    immediateAction: `Lukewarm water (NOT ice). Doctor if blistering.`,
    alsoLookFor: `Empty cans, salt residue, hiding arms, friends with similar marks`,
  },
  {
    symptom: `Child acting confused / slurred speech`,
    possibleChallenges: [`Chroming`, `Benadryl`, `Galaxy Gas`, `Nutmeg`],
    risk: 5,
    immediateAction: `Call 911. Note substances nearby. Keep sitting upright.`,
    alsoLookFor: `Empty cans/bottles, chemical smells, dilated pupils`,
  },
  {
    symptom: `Colorful metal canisters in car/room`,
    possibleChallenges: [`Galaxy Gas / Whippets`],
    risk: 5,
    immediateAction: `Ask calmly. If symptoms present, call 911.`,
    alsoLookFor: `Deflated balloons, cracker devices, B12 deficiency symptoms (tingling)`,
  },
  {
    symptom: `Sudden anxiety, secretive with phone`,
    possibleChallenges: [`Sextortion`, `Cyberbullying`, `Predator Grooming`],
    risk: 5,
    immediateAction: `Don't take phone away. Say: 'I'm not angry. Show me. We'll fix it.`,
    alsoLookFor: `Unexplained money transfers, deleting apps, withdrawal`,
  },
  {
    symptom: `Missing for extended period, phone off`,
    possibleChallenges: [`48-Hour Challenge`],
    risk: 4,
    immediateAction: `Call police. When found: address without shaming.`,
    alsoLookFor: `Social media hints beforehand, overnight bag missing`,
  },
  {
    symptom: `Unexplained scrapes and bruises`,
    possibleChallenges: [`Car Surfing`, `Climbing`, `Boat Jumping`, `Milk Crate`],
    risk: 5,
    immediateAction: `Check for head/neck injury. ER if any head impact.`,
    alsoLookFor: `Videos from heights, torn clothes, GoPro gear`,
  },
  {
    symptom: `Gel beads scattered around`,
    possibleChallenges: [`Orbeez Gun Trend`],
    risk: 3,
    immediateAction: `Check for eye injury. If eye hit: flush → ER.`,
    alsoLookFor: `Gel blaster, bags of beads, shooting videos on phone`,
  },
  {
    symptom: `Negative self-talk, body criticism`,
    possibleChallenges: [`Comparison Culture`, `Doomscrolling`],
    risk: 3,
    immediateAction: `Listen without dismissing. Monitor for disordered eating signs.`,
    alsoLookFor: `Filtered photos, following 'thinspo' accounts, diet restriction`,
  },
];
