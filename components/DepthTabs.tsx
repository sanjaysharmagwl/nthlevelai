"use client";

import { useState } from "react";
import { DepthLevel } from "@/data/nodes";
import TierContentRenderer from "./TierContentRenderer";
import styles from "./DepthTabs.module.css";

interface Props {
  depths: DepthLevel[];
  tier: number;
}

// Tab accent colours per tier
const TIER_ACTIVE_STYLES: Record<number, { background: string; color: string; border: string }> = {
  0: { background: "rgba(255,179,0,0.18)",  color: "#e65100",  border: "rgba(255,179,0,0.5)" },
  1: { background: "rgba(102,187,106,0.18)", color: "#2e7d32",  border: "rgba(102,187,106,0.5)" },
  2: { background: "rgba(79,195,247,0.18)",  color: "#0277bd",  border: "rgba(79,195,247,0.5)" },
  3: { background: "rgba(212,168,67,0.18)",  color: "var(--gold2)", border: "var(--border2)" },
  4: { background: "rgba(236,64,122,0.18)",  color: "#f06292",  border: "rgba(236,64,122,0.5)" },
  5: { background: "rgba(171,71,188,0.18)",  color: "#ce93d8",  border: "rgba(206,147,216,0.5)" },
};

export default function DepthTabs({ depths, tier }: Props) {
  const [active, setActive] = useState(0);
  const activeStyle = TIER_ACTIVE_STYLES[tier] ?? TIER_ACTIVE_STYLES[3];

  return (
    <div>
      <div className={styles.tabs}>
        {depths.map((d, i) => (
          <button
            key={i}
            className={`${styles.tab} ${active === i ? styles.active : ""}`}
            style={
              active === i
                ? {
                    background: activeStyle.background,
                    color: activeStyle.color,
                    borderColor: activeStyle.border,
                  }
                : {}
            }
            onClick={() => setActive(i)}
          >
            {d.label}
          </button>
        ))}
      </div>

      <TierContentRenderer
        key={active}
        html={depths[active].content}
        tier={tier}
        depthLabel={depths[active].label}
      />
    </div>
  );
}
