"use client";

import styles from "./ScrollInvitation.module.css";

interface ScrollInvitationProps {
  targetId: string;
}

export default function ScrollInvitation({
  targetId,
}: ScrollInvitationProps) {
  function explore() {
    const target = document.getElementById(targetId);

    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
      inline: "nearest",
    });
  }

  return (
    <button
      type="button"
      className={styles.invitation}
      onClick={explore}
      aria-label="Scroll to explore the story"
    >
      <span>Scroll to explore</span>

      <span
        className={styles.line}
        aria-hidden="true"
      >
        <span className={styles.light} />
      </span>
    </button>
  );
}
