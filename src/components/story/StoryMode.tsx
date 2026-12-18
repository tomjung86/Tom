"use client";

import Link from "next/link";
import { useState } from "react";

import { chapters } from "@/content/story/chapters";

import Beginning from "./chapters/beginning/Beginning";
import Timeline from "./navigation/Timeline";

import styles from "./StoryMode.module.css";

export default function StoryMode() {
  const [activeChapterId, setActiveChapterId] =
    useState<string>(chapters[0].id);

  const activeChapter =
    chapters.find((chapter) => chapter.id === activeChapterId)
    ?? chapters[0];

  return (
    <main className={styles.container}>

      {/* Persistent controls */}

      <header className={styles.header}>
        <Link href="/" className={styles.back}>
          <span aria-hidden="true">←</span>
          Home
        </Link>

        <span className={styles.brand}>
          Tom Schorel
          <span className={styles.brandDivider}>/</span>
          Story mode
        </span>
      </header>

      {/* Independent chapter environment */}

      <div className={styles.viewport}>
        <div
          key={activeChapter.id}
          className={styles.chapterFrame}
        >
          {activeChapter.id === "beginning" ? (
            <Beginning />
          ) : (
            <section className={styles.placeholder}>
              <span className={styles.eyebrow}>
                My story
              </span>

              <h1>{activeChapter.title}</h1>

              <span className={styles.placeholderNote}>
                Chapter under development
              </span>
            </section>
          )}
        </div>
      </div>

      {/* Persistent chapter timeline */}

      <div className={styles.timelineArea}>
        <Timeline
          chapters={chapters}
          activeChapterId={activeChapter.id}
          onSelect={setActiveChapterId}
        />
      </div>

    </main>
  );
}
