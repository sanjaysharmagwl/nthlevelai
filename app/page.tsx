import Link from "next/link";
import { NODES, getNodesByTier } from "@/data/nodes";
import { TIERS } from "@/data/tiers";
import ConceptCard from "@/components/ConceptCard";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────── */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Every concept. Every depth. Every person.</p>
        <h1 className={styles.h1}>
          Explore AI from<br />
          <em>Nursery to PhD</em>
        </h1>
        <p className={styles.tagline}>
          Click any concept to enter its world. Go deeper when you&apos;re ready.
          Go broader when you want the big picture. Your pace, your level.
        </p>
        <div className={styles.cta}>
          <Link href="/topic/ai" className={styles.btnPrimary}>
            Start at the Beginning →
          </Link>
          <Link href="/tier/0" className={styles.btnOutline}>
            🧒 I&apos;m a Beginner
          </Link>
        </div>
      </section>

      {/* ── TIERS ─────────────────────────────── */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Choose Your Level</h2>
        <p className={styles.sectionSub}>
          Each tier is a different world — same concepts, different depth. Start anywhere, move freely.
        </p>
        <div className={styles.tierGrid}>
          {TIERS.map((t) => {
            const count = getNodesByTier(t.id).length;
            const pct = Math.round((count / NODES.length) * 100);
            return (
              <Link key={t.id} href={`/tier/${t.id}`} className={styles.tierCard}>
                <span className={styles.tierArrow}>→</span>
                <span className={styles.tierEmoji}>{t.emoji}</span>
                <div className={styles.tierName}>{t.label}</div>
                <div className={styles.tierDesc}>{t.desc}</div>
                <div className={styles.tierCount} style={{ color: t.color }}>
                  {count} concepts
                </div>
                <div className={styles.tierBar}>
                  <div
                    className={styles.tierBarFill}
                    style={{ width: `${pct}%`, background: t.color }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── ALL CONCEPTS ──────────────────────── */}
      <hr className={styles.divider} />
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>All Concepts</h2>
        <p className={styles.sectionSub}>
          Click any concept to open its dedicated page — explanations, child concepts, navigation.
        </p>
        <div className={styles.conceptGrid}>
          {NODES.map((node) => (
            <ConceptCard key={node.id} node={node} variant="grid" />
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          NthLevelAI — Taking everyone from nursery to PhD in AI ·{" "}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </>
  );
}
