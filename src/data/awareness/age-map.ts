// AUTO-GENERATED — age risk map
export type RiskLevel = "L" | "M" | "H" | "P" | "-";
export const AGE_BRACKETS = ["3-7", "8-10", "11-13", "14-16", "17-20"] as const;
export type AgeBracket = typeof AGE_BRACKETS[number];

export type AgeRiskItem = { name: string; risks: Record<AgeBracket, RiskLevel>; note: string | null };
export type AgeRiskGroup = { group: string; items: AgeRiskItem[] };

export const ageRiskMap: readonly AgeRiskGroup[] = [
  {
    group: `PHYSICAL CHALLENGES & STUNTS`,
    items: [
      {
        name: `Blackout Challenge`,
        risks: { "3-7": `L`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `Peak 8-15. Kids as young as 8 have died. Watch for locked bedroom doors.`,
      },
      {
        name: `Chromebook Challenge`,
        risks: { "3-7": `-`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `School-age risk. Peaks in middle school. Talk to school about device policy.`,
      },
      {
        name: `Fire Challenge`,
        risks: { "3-7": `L`, "8-10": `M`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `Younger kids at highest risk (less fire safety awareness).`,
      },
      {
        name: `Car Surfing`,
        risks: { "3-7": `-`, "8-10": `-`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Spikes when kids start riding with teen drivers.`,
      },
      {
        name: `Risky Climbing / Urbex`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Peak teens seeking clout. 'Urbex' is the gateway search term.`,
      },
      {
        name: `Boat Jumping`,
        risks: { "3-7": `-`, "8-10": `-`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Summer seasonal. Set rules BEFORE lake/beach trips.`,
      },
      {
        name: `Milk Crate Challenge`,
        risks: { "3-7": `-`, "8-10": `-`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Backyard dare. Falls cause fractures, spinal injuries.`,
      },
      {
        name: `Salt & Ice Challenge`,
        risks: { "3-7": `-`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `School + sleepover dare. Check forearms for circular marks.`,
      },
      {
        name: `Deodorant Burn`,
        risks: { "3-7": `-`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `Common at sleepovers. Look for hiding arms.`,
      },
      {
        name: `Hot Water Challenge`,
        risks: { "3-7": `M`, "8-10": `H`, "11-13": `P`, "14-16": `M`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `Sleepover risk. Talk about what real friends never ask you to do.`,
      },
      {
        name: `Orbeez Gun Trend`,
        risks: { "3-7": `-`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Younger kids don't understand assault laws.`,
      },
    ],
  },
  {
    group: `SUBSTANCE ABUSE & DRUG MISUSE`,
    items: [
      {
        name: `Chroming / Dusting`,
        risks: { "3-7": `L`, "8-10": `M`, "11-13": `H`, "14-16": `P`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Household products = gateway. Lock aerosol storage. Sleepover risk.`,
      },
      {
        name: `Galaxy Gas / Whippets`,
        risks: { "3-7": `-`, "8-10": `-`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Sold legally online. Colorful packaging targets youth. Check car.`,
      },
      {
        name: `Benadryl Challenge`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `H`, "14-16": `P`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Lock medicine cabinets. Trip dose = lethal dose. 5+ years running.`,
      },
      {
        name: `NyQuil Chicken`,
        risks: { "3-7": `-`, "8-10": `-`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Starts as joke. Even FUMES are toxic. Lock cough syrup.`,
      },
      {
        name: `Nutmeg Challenge`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `H`, "14-16": `P`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Kitchen spice = accessible. Effects delayed (kids take more).`,
      },
      {
        name: `Tide Pod Challenge`,
        risks: { "3-7": `-`, "8-10": `M`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `Mostly past but echoes. Pods look like candy to young kids.`,
      },
      {
        name: `Cinnamon Challenge`,
        risks: { "3-7": `-`, "8-10": `M`, "11-13": `P`, "14-16": `H`, "17-20": `L` } as Record<AgeBracket, RiskLevel>,
        note: `Aspiration pneumonia risk. Persistent school dare.`,
      },
    ],
  },
  {
    group: `DIGITAL DANGERS (Non-Challenge)`,
    items: [
      {
        name: `Sextortion`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `H`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Boys are PRIMARY targets. 60% of 13-yr-olds had sexts shared without consent.`,
      },
      {
        name: `Predator Grooming`,
        risks: { "3-7": `L`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Starts in gaming (Roblox, Fortnite). Young kids most vulnerable.`,
      },
      {
        name: `Cyberbullying`,
        risks: { "3-7": `-`, "8-10": `M`, "11-13": `P`, "14-16": `H`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Peaks in middle school. Disappearing messages embolden bullies.`,
      },
      {
        name: `Body Image / Looksmax`,
        risks: { "3-7": `-`, "8-10": `M`, "11-13": `H`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Girls: Instagram filters. Boys: mewing, looksmaxxing, bone-smashing.`,
      },
      {
        name: `AI Deepfakes`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `H`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Happening in middle + high schools NOW. AI-CSAM reports up 6,400%.`,
      },
      {
        name: `Doomscrolling`,
        risks: { "3-7": `-`, "8-10": `M`, "11-13": `H`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `45% of teens say social media hurts sleep. Set phone-free bedtime.`,
      },
      {
        name: `Manosphere / Tate`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `H`, "14-16": `P`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Boys being radicalized. Watch for sigma/alpha language, rating women.`,
      },
      {
        name: `Online Drug Buying`,
        risks: { "3-7": `-`, "8-10": `-`, "11-13": `M`, "14-16": `P`, "17-20": `H` } as Record<AgeBracket, RiskLevel>,
        note: `Snapchat dealers reach teens. Fentanyl in counterfeit pills kills.`,
      },
      {
        name: `Privacy Oversharing`,
        risks: { "3-7": `M`, "8-10": `H`, "11-13": `P`, "14-16": `H`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Young kids post school uniforms, locations. Predators use this.`,
      },
      {
        name: `48-Hour Challenge`,
        risks: { "3-7": `-`, "8-10": `L`, "11-13": `H`, "14-16": `P`, "17-20": `M` } as Record<AgeBracket, RiskLevel>,
        note: `Kids deliberately go missing. Wastes police resources + real danger.`,
      },
    ],
  },
];
