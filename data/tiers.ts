export interface TierMeta {
  id: number;
  label: string;
  emoji: string;
  color: string;
  bg: string;
  desc: string;
  tagline: string;
  ageRange: string;
}

export const TIERS: TierMeta[] = [
  {
    id: 0,
    label: "Spark",
    emoji: "🧒",
    color: "#ffb74d",
    bg: "rgba(255,167,38,0.13)",
    desc: "Ages 3–7 · Playful & visual",
    tagline: "Perfect for tiny curious minds — pure wonder, zero jargon",
    ageRange: "Ages 3–7",
  },
  {
    id: 1,
    label: "Explorer",
    emoji: "🔭",
    color: "#81c784",
    bg: "rgba(102,187,106,0.13)",
    desc: "Ages 8–13 · Curious & hands-on",
    tagline: "For young explorers ready to ask 'but how?' about everything",
    ageRange: "Ages 8–13",
  },
  {
    id: 2,
    label: "Builder",
    emoji: "⚒",
    color: "#4fc3f7",
    bg: "rgba(79,195,247,0.13)",
    desc: "Ages 14+ · Code & real projects",
    tagline: "Roll up your sleeves — it's time to build real things with AI",
    ageRange: "Ages 14+",
  },
  {
    id: 3,
    label: "Practitioner",
    emoji: "🎓",
    color: "#b39ddb",
    bg: "rgba(124,106,247,0.15)",
    desc: "Undergrad · Theory + practice",
    tagline: "Theory meets practice — bridge the gap between concept and code",
    ageRange: "Undergraduate",
  },
  {
    id: 4,
    label: "Specialist",
    emoji: "🔬",
    color: "#f06292",
    bg: "rgba(236,64,122,0.13)",
    desc: "Graduate · Deep expertise",
    tagline: "Deep expertise, real research — go where most people don't",
    ageRange: "Graduate / Professional",
  },
  {
    id: 5,
    label: "Researcher",
    emoji: "🧬",
    color: "#ce93d8",
    bg: "rgba(171,71,188,0.15)",
    desc: "PhD · Frontier research",
    tagline: "The bleeding edge — open problems, unsolved mysteries, frontier ideas",
    ageRange: "PhD / Research",
  },
];

export const TIER_MAP: Record<number, TierMeta> = Object.fromEntries(
  TIERS.map((t) => [t.id, t])
);
