"use client";

import { useEffect, useRef } from "react";

import type { StoryChapter } from "@/types/story";

import styles from "./Timeline.module.css";

interface TimelineProps {
  chapters: readonly StoryChapter[];
  activeChapterId: string;
  onSelect: (chapterId: string) => void;
}

export default function Timeline({
  chapters,
  activeChapterId,
  onSelect,
}: TimelineProps) {
  const activeMarker = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    activeMarker.current?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [activeChapterId]);

  return (
    <nav
      className={styles.timeline}
      aria-label="Story chapters"
    >
      <div className={styles.track}>
        {chapters.map((chapter, index) => {
          const isActive = chapter.id === activeChapterId;

          return (
            <button
              key={chapter.id}
              ref={isActive ? activeMarker : undefined}
              type="button"
              className={styles.item}
              data-active={isActive}
              aria-current={isActive ? "step" : undefined}
              onClick={() => onSelect(chapter.id)}
            >
              <span className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <span
                className={styles.marker}
                aria-hidden="true"
              />

              <span className={styles.title}>
                {chapter.title}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
