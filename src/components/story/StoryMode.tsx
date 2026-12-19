"use client";

import GlobalMenu from "../navigation/GlobalMenu";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { ComponentType } from "react";

import { chapters } from "@/content/story/chapters";

import Beginning from "./chapters/beginning/Beginning";
import Eurocars from "./chapters/eurocars/Eurocars";
import Shapeit from "./chapters/shapeit/Shapeit";
import Dsmile from "./chapters/dsmile/Dsmile";
import Uber from "./chapters/uber/Uber";

import Timeline from "./navigation/Timeline";
import ReadingProgress from "./navigation/ReadingProgress";
import ChapterFinale from "./navigation/ChapterFinale";
import ChapterArrows from "./navigation/ChapterArrows";
import NavigationAwareness from "./navigation/NavigationAwareness";

import styles from "./StoryMode.module.css";

type ChapterId = (typeof chapters)[number]["id"];

const chapterComponents = {
  beginning: Beginning,
  eurocars: Eurocars,
  shapeit: Shapeit,
  dsmile: Dsmile,
  uber: Uber,
} satisfies Record<ChapterId, ComponentType>;

export default function StoryMode() {
  const [navigation, setNavigation] = useState<{
    chapterId: string;
    direction: "forward" | "backward";
  }>({
    chapterId: chapters[0].id,
    direction: "forward",
  });

  const activeChapterId = navigation.chapterId;

  const selectChapter = useCallback((chapterId: string) => {
    setNavigation((previous) => {
      if (previous.chapterId === chapterId) return previous;

      const from = chapters.findIndex(
        (chapter) => chapter.id === previous.chapterId
      );

      const to = chapters.findIndex(
        (chapter) => chapter.id === chapterId
      );

      if (to < 0) return previous;

      return {
        chapterId,
        direction: to > from ? "forward" : "backward",
      };
    });
  }, []);

  const activeChapter =
    chapters.find((chapter) => chapter.id === activeChapterId)
    ?? chapters[0];

  const ActiveChapter = chapterComponents[activeChapter.id];

  const chapterIndex = chapters.findIndex(
    (chapter) => chapter.id === activeChapter.id
  );

  const previousChapter = chapters[chapterIndex - 1];
  const nextChapter = chapters[chapterIndex + 1];

  // Prevent accidental horizontal browser navigation.
  useEffect(() => {
    function preventHorizontalNavigation(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey) return;
      if (event.defaultPrevented) return;

      const horizontal =
        Math.abs(event.deltaX) > Math.abs(event.deltaY);

      if (horizontal && event.cancelable) {
        event.preventDefault();
      }
    }

    window.addEventListener(
      "wheel",
      preventHorizontalNavigation,
      { passive: false }
    );

    return () => {
      window.removeEventListener(
        "wheel",
        preventHorizontalNavigation
      );
    };
  }, []);


  return (
    <main className={styles.container} data-story-shell>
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
        <GlobalMenu />
      </header>

      <div className={styles.viewport} data-story-viewport>
        <ReadingProgress key={`progress-${activeChapter.id}`} />
        <NavigationAwareness
          key={`awareness-${activeChapter.id}`}
        />
        <div
          key={activeChapter.id}
          className={styles.chapterFrame}
          data-direction={navigation.direction}
        >
          <ActiveChapter />

          <ChapterFinale
            title={nextChapter?.title}
            number={chapterIndex + 2}
            previousTitle={previousChapter?.title}
            onBack={
              previousChapter
                ? () => selectChapter(previousChapter.id)
                : undefined
            }
            onContinue={
              nextChapter
                ? () => selectChapter(nextChapter.id)
                : undefined
            }
          />
        </div>
      </div>

      <div className={styles.timelineArea}>
        <ChapterArrows
          previous={previousChapter}
          next={nextChapter}
          onSelect={selectChapter}
        />
        <Timeline
          chapters={chapters}
          activeChapterId={activeChapter.id}
          onSelect={selectChapter}
        />
      </div>
    </main>
  );
}
