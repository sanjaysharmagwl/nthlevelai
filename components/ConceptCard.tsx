import Link from "next/link";
import { ConceptNode } from "@/data/nodes";
import { TIER_MAP } from "@/data/tiers";
import styles from "./ConceptCard.module.css";

interface Props {
  node: ConceptNode;
  variant?: "grid" | "row" | "child";
}

export default function ConceptCard({ node, variant = "grid" }: Props) {
  const tm = TIER_MAP[node.tier];

  if (variant === "row") {
    return (
      <Link href={`/topic/${node.id}`} className={styles.row}>
        <div className={styles.rowIcon}>{node.icon}</div>
        <div className={styles.rowBody}>
          <div className={styles.rowTitle}>{node.title}</div>
          <div className={styles.rowSub}>{node.subtitle}</div>
          {node.children.length > 0 && (
            <div className={styles.rowMeta} style={{ color: tm.color }}>
              🔍 {node.children.length} sub-concept{node.children.length > 1 ? "s" : ""} inside
            </div>
          )}
        </div>
        <div className={styles.rowArrow}>→</div>
      </Link>
    );
  }

  if (variant === "child") {
    return (
      <Link href={`/topic/${node.id}`} className={styles.child}>
        <span className={styles.childIcon}>{node.icon}</span>
        <div className={styles.childTier} style={{ color: tm.color }}>
          {tm.emoji} {tm.label}
        </div>
        <div className={styles.childTitle}>{node.title}</div>
        <div className={styles.childSub}>{node.subtitle}</div>
        {node.children.length > 0 ? (
          <div className={styles.childDepth} style={{ color: tm.color }}>
            🔍 {node.children.length} deeper concept{node.children.length > 1 ? "s" : ""}
          </div>
        ) : (
          <div className={styles.childDepthDim}>Deepest level</div>
        )}
      </Link>
    );
  }

  // default: grid
  return (
    <Link href={`/topic/${node.id}`} className={styles.grid}>
      <span className={styles.gridIcon}>{node.icon}</span>
      <div>
        <span
          className={styles.gridDot}
          style={{ background: tm.color }}
        />
        <span className={styles.gridTierLabel}>{tm.label}</span>
      </div>
      <div className={styles.gridTitle}>{node.title}</div>
      <div className={styles.gridSub}>{node.subtitle}</div>
      {node.children.length > 0 && (
        <div className={styles.gridChildren} style={{ color: tm.color }}>
          🔍 {node.children.length} sub-topic{node.children.length > 1 ? "s" : ""}
        </div>
      )}
    </Link>
  );
}
