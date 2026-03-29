import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  NODE_MAP,
  getAllNodeIds,
  getChildNodes,
  getPrereqNodes,
  getRelatedNodes,
  type ConceptNode,
} from "@/data/nodes";
import { TIER_MAP } from "@/data/tiers";
import ConceptCard from "@/components/ConceptCard";
import TierBadge from "@/components/TierBadge";
import DepthTabs from "@/components/DepthTabs";
import BackButton from "@/components/BackButton";
import styles from "./page.module.css";

// ── Static generation: tell Next.js all valid IDs ──
export async function generateStaticParams() {
  return getAllNodeIds().map((id) => ({ id }));
}

// ── Dynamic metadata per topic ──
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const node = NODE_MAP[id];
  if (!node) return { title: "Not Found" };
  return {
    title: node.title,
    description: node.subtitle,
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const node = NODE_MAP[id];
  if (!node) notFound();

  const tm = TIER_MAP[node.tier];
  const children = getChildNodes(node);
  const prereqs = getPrereqNodes(node);
  const related = getRelatedNodes(node);

  return (
    <div className={styles.wrap}>
      {/* ── LEFT: Main Content ─────────────────── */}
      <main className={styles.main}>
        <BackButton />

        {/* Hero */}
        <div className={`${styles.hero} ${styles[`heroTier${node.tier}`]}`}>
          <TierBadge tier={node.tier} size="md" />
          <div className={styles.icon}>{node.icon}</div>
          <h1 className={styles.title}>{node.title}</h1>
          <p className={styles.subtitle}>{node.subtitle}</p>
        </div>

        {/* Depth tabs — tier-aware client component */}
        <DepthTabs depths={node.depths} tier={node.tier} />

        {/* Children — the main zoom-in feature */}
        <div id="children" className={styles.childrenSection}>
          <div className={styles.sectionLabel}>
            {children.length > 0
              ? `Zoom Into — ${children.length} Sub-Concept${children.length > 1 ? "s" : ""}`
              : "You've Reached the Deepest Level"}
          </div>
          {children.length > 0 ? (
            <div className={styles.childrenGrid}>
              {children.map((c) => (
                <ConceptCard key={c.id} node={c} variant="child" />
              ))}
            </div>
          ) : (
            <div className={styles.leafNote}>
              No sub-concepts below this level in the prototype. In the full
              platform, this expands into advanced research topics, papers, and
              open problems.
            </div>
          )}
        </div>

        {/* Concept Map */}
        {children.length > 0 && (
          <div className={styles.map}>
            <div className={styles.mapTitle}>🗺 Concept Map</div>
            <div className={styles.mapCenter}>
              <div className={styles.mapMain} style={{ borderColor: tm.color }}>
                {node.icon} {node.title}
              </div>
            </div>
            <div className={styles.mapConnector}>↓</div>
            <div className={styles.mapRow}>
              {children.map((c) => (
                <Link key={c.id} href={`/topic/${c.id}`} className={styles.mapChild}>
                  {c.icon} {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ── RIGHT: Sidebar ─────────────────────── */}
      <aside className={styles.sidebar}>
        {/* Zoom CTA */}
        {children.length > 0 && (
          <div className={styles.ctaCard}>
            <div className={styles.ctaTitle}>
              🔍 {children.length} sub-concept{children.length > 1 ? "s" : ""} await
            </div>
            <div className={styles.ctaDesc}>
              Scroll down to explore the concepts that live inside &quot;{node.title}&quot;
            </div>
            <a href="#children" className={styles.ctaBtn} style={{ background: tm.color, color: "#1a1208" }}>
              Explore Children ↓
            </a>
          </div>
        )}

        {/* Prerequisites */}
        <div className={styles.sideCard}>
          <div className={styles.sideLabel}>⬆ Prerequisites First</div>
          {prereqs.length > 0 ? (
            prereqs.map((n) => (
              <ConnItem key={n.id} node={n} />
            ))
          ) : (
            <p className={styles.emptyNote}>None — this is an entry point</p>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className={styles.sideCard}>
            <div className={styles.sideLabel}>↔ Related Concepts</div>
            {related.map((n) => (
              <ConnItem key={n.id} node={n} />
            ))}
          </div>
        )}

        {/* Tier info */}
        <div className={styles.sideCard}>
          <div className={styles.sideLabel}>📚 About This Tier</div>
          <div className={styles.tierInfo}>
            <span className={styles.tierInfoEmoji}>{tm.emoji}</span>
            <div>
              <div className={styles.tierInfoName}>{tm.label}</div>
              <div className={styles.tierInfoDesc}>{tm.desc}</div>
            </div>
          </div>
          <Link
            href={`/tier/${node.tier}`}
            className={styles.tierInfoLink}
            style={{ color: tm.color }}
          >
            See all {tm.label} concepts →
          </Link>
        </div>
      </aside>
    </div>
  );
}

// Small helper component
function ConnItem({ node }: { node: ConceptNode }) {
  const tm = TIER_MAP[node.tier];
  return (
    <Link href={`/topic/${node.id}`} className={styles.connItem}>
      <span className={styles.connDot} style={{ background: tm.color }} />
      <div className={styles.connInfo}>
        <div className={styles.connTitle}>{node.icon} {node.title}</div>
        <div className={styles.connTier}>{tm.label}</div>
      </div>
      <span className={styles.connArrow}>›</span>
    </Link>
  );
}
