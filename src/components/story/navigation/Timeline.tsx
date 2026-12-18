"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import type { StoryChapter } from "@/types/story";

import styles from "./Timeline.module.css";

interface TimelineProps {
  chapters: readonly StoryChapter[];
  activeChapterId: string;
  onSelect: (chapterId: string) => void;
}

function isVertical() {
  return window.matchMedia(
    "(max-width: 700px) and (orientation: portrait)"
  ).matches;
}

export default function Timeline({
  chapters,
  activeChapterId,
  onSelect,
}: TimelineProps) {
  const timeline = useRef<HTMLElement>(null);
  const activeMarker = useRef<HTMLButtonElement>(null);

  const drag = useRef({
    pointerId: -1,
    start: 0,
    scroll: 0,
    moved: false,
  });

  const suppressClick = useRef(false);

  function centreMarker(
    marker: HTMLButtonElement,
    immediate = false
  ) {
    const element = timeline.current;
    if (!element) return;

    const bounds = element.getBoundingClientRect();
    const target = marker.getBoundingClientRect();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const behavior =
      immediate || reducedMotion ? "instant" : "smooth";

    if (isVertical()) {
      element.scrollTo({
        top:
          element.scrollTop +
          target.top - bounds.top +
          target.height / 2 - bounds.height / 2,
        behavior,
      });
    } else {
      element.scrollTo({
        left:
          element.scrollLeft +
          target.left - bounds.left +
          target.width / 2 - bounds.width / 2,
        behavior,
      });
    }
  }

  useEffect(() => {
    if (activeMarker.current) {
      centreMarker(activeMarker.current);
    }
  }, [activeChapterId]);

  useEffect(() => {
    const element = timeline.current;
    if (!element) return;

    const observer = new ResizeObserver(() => {
      if (activeMarker.current) {
        centreMarker(activeMarker.current, true);
      }
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Keep wheel and trackpad gestures inside the timeline.
  useEffect(() => {
    const element = timeline.current;
    if (!element) return;

    function handleWheel(event: WheelEvent) {
      // Preserve browser zoom and accessibility gestures.
      if (event.ctrlKey || event.metaKey) return;

      if (event.deltaX === 0 && event.deltaY === 0) return;

      if (event.cancelable) {
        event.preventDefault();
      }

      const vertical = isVertical();

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? vertical
              ? element!.clientHeight
              : element!.clientWidth
            : 1;

      const distance = delta * multiplier;

      if (vertical) {
        element!.scrollTop += distance;
      } else {
        element!.scrollLeft += distance;
      }
    }

    element.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, []);

  function selectNearest() {
    const element = timeline.current;
    if (!element) return;

    const vertical = isVertical();
    const bounds = element.getBoundingClientRect();

    const centre = vertical
      ? bounds.top + bounds.height / 2
      : bounds.left + bounds.width / 2;

    const markers =
      element.querySelectorAll<HTMLButtonElement>(
        "[data-chapter-id]"
      );

    let nearest: HTMLButtonElement | null = null;
    let distance = Infinity;

    markers.forEach((marker) => {
      const rect = marker.getBoundingClientRect();

      const position = vertical
        ? rect.top + rect.height / 2
        : rect.left + rect.width / 2;

      const difference = Math.abs(position - centre);

      if (difference < distance) {
        distance = difference;
        nearest = marker;
      }
    });

    const marker = nearest as HTMLButtonElement | null;

    if (marker?.dataset.chapterId) {
      onSelect(marker.dataset.chapterId);
      centreMarker(marker);
    }
  }

  function handlePointerDown(
    event: PointerEvent<HTMLElement>
  ) {
    suppressClick.current = false;

    if (
      event.pointerType !== "mouse" ||
      event.button !== 0
    ) return;

    const element = event.currentTarget;
    const vertical = isVertical();

    drag.current = {
      pointerId: event.pointerId,
      start: vertical ? event.clientY : event.clientX,
      scroll: vertical
        ? element.scrollTop
        : element.scrollLeft,
      moved: false,
    };
  }

  function handlePointerMove(
    event: PointerEvent<HTMLElement>
  ) {
    const state = drag.current;

    if (state.pointerId !== event.pointerId) return;

    const element = event.currentTarget;
    const vertical = isVertical();

    const position = vertical
      ? event.clientY
      : event.clientX;

    const delta = position - state.start;

    if (!state.moved && Math.abs(delta) < 6) return;

    if (!state.moved) {
      state.moved = true;
      element.setPointerCapture(event.pointerId);
      element.dataset.dragging = "true";
    }

    event.preventDefault();

    if (vertical) {
      element.scrollTop = state.scroll - delta;
    } else {
      element.scrollLeft = state.scroll - delta;
    }
  }

  function finishDrag(
    event: PointerEvent<HTMLElement>
  ) {
    if (drag.current.pointerId !== event.pointerId) return;

    const element = event.currentTarget;
    const moved = drag.current.moved;

    drag.current.pointerId = -1;
    delete element.dataset.dragging;

    if (element.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }

    if (moved) {
      suppressClick.current = true;
      selectNearest();
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLElement>
  ) {
    const index = chapters.findIndex(
      (chapter) => chapter.id === activeChapterId
    );

    const vertical = isVertical();
    let next = index;

    if (
      event.key === (vertical ? "ArrowDown" : "ArrowRight")
    ) {
      next++;
    } else if (
      event.key === (vertical ? "ArrowUp" : "ArrowLeft")
    ) {
      next--;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = chapters.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    next = Math.max(
      0,
      Math.min(chapters.length - 1, next)
    );

    const chapter = chapters[next];
    if (!chapter) return;

    onSelect(chapter.id);

    const buttons =
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "[data-chapter-id]"
      );

    buttons[next]?.focus({ preventScroll: true });
  }

  return (
    <nav
      ref={timeline}
      className={styles.timeline}
      aria-label="Story chapters"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onLostPointerCapture={finishDrag}
      onPointerLeave={(event) => {
        if (!drag.current.moved) finishDrag(event);
      }}
      onKeyDown={handleKeyDown}
      onClickCapture={(event) => {
        if (suppressClick.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }
      }}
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
              data-chapter-id={chapter.id}
              data-active={isActive}
              aria-current={isActive ? "step" : undefined}
              onClick={(event) => {
                onSelect(chapter.id);
                centreMarker(event.currentTarget);
              }}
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
