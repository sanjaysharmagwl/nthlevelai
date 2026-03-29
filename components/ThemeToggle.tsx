"use client";

import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // On first mount, read saved preference (or default to light)
  useEffect(() => {
    const saved = localStorage.getItem("nth-theme") as Theme | null;
    const initial: Theme = saved ?? "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial === "dark" ? "dark" : "");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next === "dark" ? "dark" : "");
    localStorage.setItem("nth-theme", next);
  };

  // Avoid hydration flash — render a placeholder until mounted
  if (!mounted) {
    return <div className={styles.placeholder} aria-hidden="true" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      className={styles.toggle}
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {/* Sun icon */}
      <span className={`${styles.icon} ${!isDark ? styles.iconActive : ""}`}>
        ☀️
      </span>

      {/* Track + Thumb */}
      <span className={`${styles.track} ${isDark ? styles.trackDark : styles.trackLight}`}>
        <span className={`${styles.thumb} ${isDark ? styles.thumbRight : styles.thumbLeft}`} />
      </span>

      {/* Moon icon */}
      <span className={`${styles.icon} ${isDark ? styles.iconActive : ""}`}>
        🌙
      </span>
    </button>
  );
}
