import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: {
    default: "NthLevelAI — Explore AI from Nursery to PhD",
    template: "%s — NthLevelAI",
  },
  description:
    "An infinite-zoom learning platform for AI. Start anywhere — from age 3 to PhD — and progressively drill into any concept at your own pace.",
  keywords: ["AI", "machine learning", "education", "deep learning", "learn AI"],
  openGraph: {
    siteName: "NthLevelAI",
    type: "website",
  },
};

// Script that runs before hydration to avoid flash of wrong theme.
// Reads localStorage and sets data-theme="dark" if needed.
// Light is default so we only act when dark is explicitly saved.
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('nth-theme');
    if (t === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Inline blocking script — prevents flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Nav />
        <main style={{ paddingTop: "60px" }}>{children}</main>
      </body>
    </html>
  );
}
