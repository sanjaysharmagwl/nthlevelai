import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <div style={{ fontSize: "64px", marginBottom: "16px" }}>🔍</div>
      <h1
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "36px",
          color: "var(--cream)",
          marginBottom: "12px",
        }}
      >
        Concept Not Found
      </h1>
      <p style={{ color: "var(--muted)", fontSize: "16px", marginBottom: "32px" }}>
        This concept doesn&apos;t exist yet — but it might in the full platform.
      </p>
      <Link
        href="/"
        style={{
          background: "var(--gold)",
          color: "var(--bg)",
          padding: "12px 24px",
          borderRadius: "10px",
          fontWeight: "700",
          fontSize: "14px",
        }}
      >
        Back to Home →
      </Link>
    </div>
  );
}
