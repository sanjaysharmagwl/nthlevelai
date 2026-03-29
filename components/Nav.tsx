"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import styles from "./Nav.module.css";

export default function Nav() {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/^\/nthlevelai(?=\/|$)/, "") || "/";

  const links = [
    { href: "/", label: "Home" },
    { href: "/tier/0", label: "🧒 For Kids" },
    { href: "/tier/2", label: "⚒ Builders" },
    { href: "/tier/4", label: "🔬 Specialists" },
    { href: "/tier/5", label: "🧬 Researchers" },
  ];

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        Nth<span>Level</span>AI
      </Link>
      <div className={styles.links}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`${styles.link} ${normalizedPath === l.href ? styles.active : ""}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <ThemeToggle />
    </nav>
  );
}
