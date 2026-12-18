"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ComponentType } from "react";

import { chapters } from "@/content/story/chapters";

import Beginning from "./chapters/beginning/Beginning";
import Eurocars from "./chapters/eurocars/Eurocars";
import Seoul from "./chapters/seoul/Seoul";
import Shapeit from "./chapters/shapeit/Shapeit";
import Australia from "./chapters/australia/Australia";
import Dsmile from "./chapters/dsmile/Dsmile";
import Antler from "./chapters/antler/Antler";
import Uber from "./chapters/uber/Uber";

import Timeline from "./navigation/Timeline";

import styles from "./StoryMode.module.css";

type ChapterId = (typeof chapters)[number]["id"];

const chapterComponents = {
  beginning: Beginning,
  eurocars: Eurocars,
  seoul: Seoul,
  shapeit: Shapeit,
  australia: Australia,
  dsmile: Dsmile,
  antler: Antler,
  uber: Uber,
} satisfies Record<ChapterId, ComponentType>;

export default function StoryMode() {
  const [activeChapterId, setActiveChapterId] =
    useState<string>(chapters[0].id);

  const activeChapter =
    chapters.find((chapter) => chapter.id === activeChapterId)
    ?? chapters[0];

  const ActiveChapter = chapterComponents[activeChapter.id];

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
    <main className={styles.container}>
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

      <div className={styles.viewport}>
        <div
          key={activeChapter.id}
          className={styles.chapterFrame}
        >
          <ActiveChapter />
        </div>
      </div>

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
