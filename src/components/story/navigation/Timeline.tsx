"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { StoryChapter } from "@/types/story";

import styles from "./Timeline.module.css";

interface TimelineProps {
  chapters: readonly StoryChapter[];
  activeChapterId: string;
  onSelect: (chapterId: string) => void;
}

const shortTitles: Record<string, string> = {
  beginning: "The Beginning",
  eurocars: "Eurocars",
  seoul: "Seoul",
  shapeit: "SHAPEit",
  australia: "Australia",
  dsmile: "Dsmile",
  antler: "Antler",
  uber: "Uber",
};

export default function Timeline({
  chapters,
  activeChapterId,
  onSelect,
}: TimelineProps) {
  const [expanded, setExpanded] = useState(false);
  const dock = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const activeIndex = Math.max(
    0,
    chapters.findIndex((chapter) => chapter.id === activeChapterId)
  );

  const active = chapters[activeIndex];
  const previous = chapters[activeIndex - 1];
  const next = chapters[activeIndex + 1];

  function select(id: string) {
    setExpanded(false);
    onSelect(id);
  }

  useEffect(() => {
    if (!expanded) return;

    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !dock.current?.contains(event.target)
      ) {
        setExpanded(false);
      }
    }

    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        toggle.current?.focus();
      }
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  if (!active) return null;

  return (
    <>
      <nav
        className={styles.desktop}
        aria-label="Journey chapters"
      >
        <ol
          className={styles.track}
          style={{
            "--chapter-count": chapters.length,
          } as CSSProperties}
        >
          {chapters.map((chapter, index) => (
            <li
              key={chapter.id}
              className={styles.item}
              data-active={index === activeIndex}
              data-past={index < activeIndex}
            >
              <button
                type="button"
                className={styles.chapter}
                aria-current={
                  index === activeIndex ? "step" : undefined
                }
                aria-label={chapter.title}
                title={chapter.title}
                onClick={() => select(chapter.id)}
              >
                <span className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className={styles.marker}
                  aria-hidden="true"
                />

                <span className={styles.label}>
                  {shortTitles[chapter.id] ?? chapter.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.mobile} ref={dock}>
        {expanded && (
          <nav
            id="mobile-chapter-selector"
            className={styles.selector}
            aria-label="Choose a journey chapter"
          >
            <span className={styles.selectorHeading}>
              Your journey
            </span>

            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                type="button"
                className={styles.option}
                data-active={index === activeIndex}
                data-past={index < activeIndex}
                aria-current={
                  index === activeIndex ? "step" : undefined
                }
                onClick={() => {
                  select(chapter.id);
                  toggle.current?.focus();
                }}
              >
                <span className={styles.optionMarker} />
                <span className={styles.optionNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{chapter.title}</span>
              </button>
            ))}
          </nav>
        )}

        <div
          className={styles.dockProgress}
          aria-hidden="true"
        >
          <span
            style={{
              "--chapter-index": activeIndex,
              "--chapter-count": chapters.length,
            } as CSSProperties}
          />
        </div>

        <div className={styles.dockControls}>
          <button
            type="button"
            className={styles.dockArrow}
            disabled={!previous}
            aria-label={
              previous
                ? `Previous chapter: ${previous.title}`
                : "No previous chapter"
            }
            onClick={() => previous && select(previous.id)}
          >
            ‹
          </button>

          <button
            ref={toggle}
            type="button"
            className={styles.dockTitle}
            aria-expanded={expanded}
            aria-controls={
              expanded ? "mobile-chapter-selector" : undefined
            }
            onClick={() => setExpanded(!expanded)}
          >
            <span className={styles.dockNumber}>
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(chapters.length).padStart(2, "0")}
            </span>

            <span className={styles.dockLabel}>
              {active.title}
              <span
                className={styles.chevron}
                data-expanded={expanded}
                aria-hidden="true"
              >
                ⌃
              </span>
            </span>
          </button>

          <button
            type="button"
            className={styles.dockArrow}
            disabled={!next}
            aria-label={
              next
                ? `Next chapter: ${next.title}`
                : "No next chapter"
            }
            onClick={() => next && select(next.id)}
          >
            ›
          </button>
        </div>
      </div>
    </>
  );
}
