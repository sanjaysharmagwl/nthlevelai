import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getNodesByTier, NODES } from "@/data/nodes";
import { TIERS, TIER_MAP } from "@/data/tiers";
import ConceptCard from "@/components/ConceptCard";
import styles from "./page.module.css";

// Static generation for all tiers
export async function generateStaticParams() {
  return TIERS.map((t) => ({ tier: String(t.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tier: string }>;
}): Promise<Metadata> {
  const { tier } = await params;
  const tm = TIER_MAP[Number(tier)];
  if (!tm) return { title: "Not Found" };
  return {
    title: `${tm.label} — ${tm.desc}`,
    description: tm.tagline,
  };
}

export default async function TierPage({
  params,
}: {
  params: Promise<{ tier: string }>;
}) {
  const { tier } = await params;
  const tierIdx = Number(tier);
  const tm = TIER_MAP[tierIdx];
  if (!tm) notFound();

  const tierNodes = getNodesByTier(tierIdx);
  const totalDepthLevels = tierNodes.reduce((s, n) => s + n.depths.length, 0);
  const totalChildren = tierNodes.reduce((s, n) => s + n.children.length, 0);

  const prevTier = tierIdx > 0 ? TIER_MAP[tierIdx - 1] : null;
  const nextTier = tierIdx < TIERS.length - 1 ? TIER_MAP[tierIdx + 1] : null;

  return (
    <>
      {/* ── HERO ──────────────────────────────── */}
      <section className={styles.hero}>
        <span className={styles.bigEmoji}>{tm.emoji}</span>
        <h1 className={styles.h1}>
          <em>{tm.label}</em>
        </h1>
        <p className={styles.tagline}>{tm.tagline}</p>

        {/* Tier navigation pills */}
        <div className={styles.tierNav}>
          {TIERS.map((t) => (
            <Link
              key={t.id}
              href={`/tier/${t.id}`}
              className={`${styles.pill} ${t.id === tierIdx ? styles.activePill : ""}`}
              style={
                t.id === tierIdx
                  ? { background: t.color, borderColor: t.color, color: "#1a1208" }
                  : {}
              }
            >
              {t.emoji} {t.label}
            </Link>
          ))}
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statVal} style={{ color: tm.color }}>
              {tierNodes.length}
            </div>
            <div className={styles.statLabel}>Concepts</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statVal} style={{ color: tm.color }}>
              {totalChildren}
            </div>
            <div className={styles.statLabel}>Sub-topics</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statVal} style={{ color: tm.color }}>
              {totalDepthLevels}
            </div>
            <div className={styles.statLabel}>Depth Levels</div>
          </div>
        </div>
      </section>

      {/* ── CONCEPTS ──────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.sectionLabel}>
          {tierNodes.length} Concept{tierNodes.length !== 1 ? "s" : ""} at the {tm.label} Level
        </div>

        {tierNodes.length > 0 ? (
          <div className={styles.list}>
            {tierNodes.map((node) => (
              <ConceptCard key={node.id} node={node} variant="row" />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            No concepts at this tier yet in the prototype.
          </div>
        )}
      </section>

      {/* ── TIER NAVIGATION ───────────────────── */}
      <div className={styles.boundary}>
        {prevTier && (
          <Link href={`/tier/${prevTier.id}`} className={styles.boundaryCard}>
            <span className={styles.boundaryEmoji}>{prevTier.emoji}</span>
            <div className={styles.boundaryDir}>← Simpler Level</div>
            <div className={styles.boundaryName}>{prevTier.label}</div>
            <div className={styles.boundaryDesc}>{prevTier.desc}</div>
          </Link>
        )}
        {nextTier && (
          <Link href={`/tier/${nextTier.id}`} className={`${styles.boundaryCard} ${styles.boundaryRight}`}>
            <span className={styles.boundaryEmoji}>{nextTier.emoji}</span>
            <div className={styles.boundaryDir}>→ Deeper Level</div>
            <div className={styles.boundaryName}>{nextTier.label}</div>
            <div className={styles.boundaryDesc}>{nextTier.desc}</div>
          </Link>
        )}
      </div>
    </>
  );
}
