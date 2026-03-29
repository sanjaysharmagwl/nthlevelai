"use client";

// ─────────────────────────────────────────────────────────────
//  TierContentRenderer
//  Wraps raw HTML content with tier-specific visual skins.
//  Each tier gets a completely different look and feel:
//
//  0 Spark       — Playful, bubbly, large font, pastel cards
//  1 Explorer    — Adventurous, colourful callouts, fun facts
//  2 Builder     — Code-editor dark terminal, step badges
//  3 Practitioner— Textbook clean, definition & formula boxes
//  4 Specialist  — Dense academic, citation panels, footnotes
//  5 Researcher  — arXiv/journal layout, theorem & abstract boxes
// ─────────────────────────────────────────────────────────────

import styles from "./TierContentRenderer.module.css";

interface Props {
  html: string;
  tier: number;
  depthLabel: string;
}

export default function TierContentRenderer({ html, tier, depthLabel }: Props) {
  const wrapperClass = [
    styles.base,
    styles[`tier${tier}`],
  ].join(" ");

  if (tier === 0) return <Spark html={html} depthLabel={depthLabel} wrapperClass={wrapperClass} />;
  if (tier === 1) return <Explorer html={html} depthLabel={depthLabel} wrapperClass={wrapperClass} />;
  if (tier === 2) return <Builder html={html} depthLabel={depthLabel} wrapperClass={wrapperClass} />;
  if (tier === 3) return <Practitioner html={html} depthLabel={depthLabel} wrapperClass={wrapperClass} />;
  if (tier === 4) return <Specialist html={html} depthLabel={depthLabel} wrapperClass={wrapperClass} />;
  return <Researcher html={html} depthLabel={depthLabel} wrapperClass={wrapperClass} />;
}

// ── Tier 0: SPARK ──────────────────────────────────────────
function Spark({ html, wrapperClass }: { html: string; depthLabel: string; wrapperClass: string }) {
  return (
    <div className={`${wrapperClass} ${styles.sparkWrap}`}>
      <div className={styles.sparkBubble}>
        <span className={styles.sparkStars}>✨ Let&apos;s Learn! ✨</span>
      </div>
      <div
        className={styles.sparkContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className={styles.sparkFooter}>
        <span>🌟</span><span>Great job reading this far!</span><span>🌟</span>
      </div>
    </div>
  );
}

// ── Tier 1: EXPLORER ───────────────────────────────────────
function Explorer({ html, wrapperClass }: { html: string; depthLabel: string; wrapperClass: string }) {
  return (
    <div className={`${wrapperClass} ${styles.explorerWrap}`}>
      <div className={styles.explorerBanner}>
        <span className={styles.explorerCompass}>🔭</span>
        <span className={styles.explorerTitle}>Explorer&apos;s Field Notes</span>
      </div>
      <div
        className={styles.explorerContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className={styles.explorerBadge}>
        🏅 Explorer Badge Earned
      </div>
    </div>
  );
}

// ── Tier 2: BUILDER ────────────────────────────────────────
function Builder({ html, wrapperClass }: { html: string; depthLabel: string; wrapperClass: string }) {
  return (
    <div className={`${wrapperClass} ${styles.builderWrap}`}>
      <div className={styles.builderTerminalBar}>
        <span className={styles.builderDot} style={{ background: "#ff5f57" }} />
        <span className={styles.builderDot} style={{ background: "#ffbd2e" }} />
        <span className={styles.builderDot} style={{ background: "#28c840" }} />
        <span className={styles.builderTerminalTitle}>nthlevelai — concept.py</span>
      </div>
      <div
        className={styles.builderContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

// ── Tier 3: PRACTITIONER ────────────────────────────────────
function Practitioner({ html, wrapperClass }: { html: string; depthLabel: string; wrapperClass: string }) {
  return (
    <div className={`${wrapperClass} ${styles.practitionerWrap}`}>
      <div className={styles.practitionerRule} />
      <div
        className={styles.practitionerContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className={styles.practitionerRule} />
    </div>
  );
}

// ── Tier 4: SPECIALIST ──────────────────────────────────────
function Specialist({ html, wrapperClass }: { html: string; depthLabel: string; wrapperClass: string }) {
  return (
    <div className={`${wrapperClass} ${styles.specialistWrap}`}>
      <div className={styles.specialistHeader}>
        <span className={styles.specialistSection}>§ Technical Analysis</span>
      </div>
      <div
        className={styles.specialistContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

// ── Tier 5: RESEARCHER ──────────────────────────────────────
function Researcher({ html, wrapperClass }: { html: string; depthLabel: string; wrapperClass: string }) {
  return (
    <div className={`${wrapperClass} ${styles.researcherWrap}`}>
      <div className={styles.researcherAbstractBar}>
        <span className={styles.researcherTag}>Abstract</span>
        <span className={styles.researcherJournal}>NthLevelAI Research Notes · 2025</span>
      </div>
      <div
        className={styles.researcherContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className={styles.researcherFootnote}>
        ※ Content reflects current understanding. Refer to cited papers for formal proofs.
      </div>
    </div>
  );
}
