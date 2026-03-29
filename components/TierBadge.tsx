import { TIER_MAP } from "@/data/tiers";
import styles from "./TierBadge.module.css";

interface Props {
  tier: number;
  size?: "sm" | "md";
}

export default function TierBadge({ tier, size = "sm" }: Props) {
  const tm = TIER_MAP[tier];
  if (!tm) return null;

  return (
    <span
      className={`${styles.badge} ${styles[size]}`}
      style={{ color: tm.color, borderColor: `${tm.color}44` }}
    >
      {tm.emoji} {tm.label}
    </span>
  );
}
