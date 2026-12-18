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

function prefersReducedMotion() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
}

function getPosition(element: HTMLElement) {
  return isVertical()
    ? element.scrollTop
    : element.scrollLeft;
}

function setPosition(
  element: HTMLElement,
  position: number
) {
  if (isVertical()) {
    element.scrollTop = position;
  } else {
    element.scrollLeft = position;
  }
}

function getMarkers(element: HTMLElement) {
  return Array.from(
    element.querySelectorAll<HTMLButtonElement>(
      "[data-chapter-id]"
    )
  );
}

function getCentreDistance(
  element: HTMLElement,
  marker: HTMLElement
) {
  const bounds = element.getBoundingClientRect();
  const target = marker.getBoundingClientRect();

  return isVertical()
    ? target.top + target.height / 2
      - bounds.top - bounds.height / 2
    : target.left + target.width / 2
      - bounds.left - bounds.width / 2;
}

export default function Timeline({
  chapters,
  activeChapterId,
  onSelect,
}: TimelineProps) {
  const timeline = useRef<HTMLElement>(null);

  const animation = useRef(0);
  const visualFrame = useRef(0);
  const settleTimer = useRef<number | undefined>(undefined);

  const suppressClick = useRef(false);
  const nativeTouch = useRef(false);
  const touchScrolling = useRef(false);

  const drag = useRef({
    pointerId: -1,
    start: 0,
    scroll: 0,
    lastPosition: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });

  function stopMotion() {
    cancelAnimationFrame(animation.current);
    window.clearTimeout(settleTimer.current);
    animation.current = 0;
  }

  function updateVisuals() {
    const element = timeline.current;
    if (!element) return;

    const markers = getMarkers(element);
    const vertical = isVertical();

    const spacing = markers[0]
      ? vertical
        ? markers[0].offsetHeight
        : markers[0].offsetWidth
      : 180;

    markers.forEach((marker) => {
      const distance = Math.abs(
        getCentreDistance(element, marker)
      );

      const proximity = Math.max(
        0,
        1 - distance / (spacing * 2.5)
      );

      marker.style.setProperty(
        "--proximity",
        proximity.toFixed(3)
      );
    });
  }

  function scheduleVisuals() {
    cancelAnimationFrame(visualFrame.current);

    visualFrame.current = requestAnimationFrame(
      updateVisuals
    );
  }

  function animateTo(
    target: number,
    duration = 420
  ) {
    const element = timeline.current;
    if (!element) return;

    stopMotion();

    const start = getPosition(element);
    const distance = target - start;

    if (
      prefersReducedMotion() ||
      Math.abs(distance) < 1
    ) {
      setPosition(element, target);
      scheduleVisuals();
      return;
    }

    const started = performance.now();

    function frame(now: number) {
      const progress = Math.min(
        1,
        (now - started) / duration
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setPosition(
        element!,
        start + distance * eased
      );

      scheduleVisuals();

      if (progress < 1) {
        animation.current =
          requestAnimationFrame(frame);
      } else {
        animation.current = 0;
      }
    }

    animation.current = requestAnimationFrame(frame);
  }

  function centreMarker(
    marker: HTMLButtonElement,
    immediate = false
  ) {
    const element = timeline.current;
    if (!element) return;

    const target =
      getPosition(element) +
      getCentreDistance(element, marker);

    if (immediate) {
      stopMotion();
      setPosition(element, target);
      scheduleVisuals();
    } else {
      animateTo(target);
    }
  }

  function selectNearest() {
    const element = timeline.current;
    if (!element) return;

    const markers = getMarkers(element);

    const nearest = markers.reduce<
      HTMLButtonElement | undefined
    >((closest, marker) => {
      if (!closest) return marker;

      return Math.abs(
        getCentreDistance(element, marker)
      ) < Math.abs(
        getCentreDistance(element, closest)
      )
        ? marker
        : closest;
    }, undefined);

    if (!nearest?.dataset.chapterId) return;

    onSelect(nearest.dataset.chapterId);
    centreMarker(nearest);
  }

  function scheduleSettle(delay = 180) {
    window.clearTimeout(settleTimer.current);

    settleTimer.current = window.setTimeout(
      selectNearest,
      delay
    );
  }

  function startMomentum(initialVelocity: number) {
    const element = timeline.current;
    if (!element) return;

    stopMotion();

    if (
      prefersReducedMotion() ||
      Math.abs(initialVelocity) < 0.04
    ) {
      selectNearest();
      return;
    }

    let velocity = Math.max(
      -2.5,
      Math.min(2.5, initialVelocity)
    );

    let previous = performance.now();
    const started = previous;

    function frame(now: number) {
      const elapsed = Math.min(32, now - previous);
      previous = now;

      const before = getPosition(element!);

      setPosition(
        element!,
        before + velocity * elapsed
      );

      velocity *= Math.pow(0.94, elapsed / 16.67);

      scheduleVisuals();

      const stopped =
        Math.abs(getPosition(element!) - before) < 0.1;

      if (
        Math.abs(velocity) < 0.04 ||
        now - started > 900 ||
        stopped
      ) {
        animation.current = 0;
        selectNearest();
        return;
      }

      animation.current =
        requestAnimationFrame(frame);
    }

    animation.current = requestAnimationFrame(frame);
  }

  useEffect(() => {
    const element = timeline.current;
    if (!element) return;

    const marker = getMarkers(element).find(
      (item) => item.dataset.chapterId === activeChapterId
    );

    if (marker) centreMarker(marker);

    // The active chapter is the only trigger for recentering.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapterId]);

  useEffect(() => {
    const element = timeline.current;
    if (!element) return;

    function handleWheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey) return;

      if (event.deltaX === 0 && event.deltaY === 0) {
        return;
      }

      if (event.cancelable) {
        event.preventDefault();
      }

      stopMotion();

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? isVertical()
              ? element!.clientHeight
              : element!.clientWidth
            : 1;

      setPosition(
        element!,
        getPosition(element!) + delta * multiplier
      );

      scheduleVisuals();
      scheduleSettle();
    }

    function handleScroll() {
      scheduleVisuals();

      if (
        touchScrolling.current &&
        !nativeTouch.current &&
        !animation.current
      ) {
        scheduleSettle(220);
      }
    }

    function handleTouchStart() {
      stopMotion();
      nativeTouch.current = true;
      touchScrolling.current = false;
    }

    function handleTouchMove() {
      touchScrolling.current = true;
    }

    function handleTouchEnd() {
      nativeTouch.current = false;

      if (touchScrolling.current) {
        scheduleSettle(220);
      }
    }

    const observer = new ResizeObserver(() => {
      const marker = getMarkers(element).find(
        (item) => item.dataset.active === "true"
      );

      if (marker) centreMarker(marker, true);

      scheduleVisuals();
    });

    observer.observe(element);

    element.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    element.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    element.addEventListener(
      "touchstart", handleTouchStart, { passive: true }
    );

    element.addEventListener(
      "touchmove", handleTouchMove, { passive: true }
    );

    element.addEventListener("touchend", handleTouchEnd);
    element.addEventListener("touchcancel", handleTouchEnd);

    scheduleVisuals();

    return () => {
      observer.disconnect();
      stopMotion();
      cancelAnimationFrame(visualFrame.current);

      element.removeEventListener("wheel", handleWheel);
      element.removeEventListener("scroll", handleScroll);
      element.removeEventListener("touchstart", handleTouchStart);
      element.removeEventListener("touchmove", handleTouchMove);
      element.removeEventListener("touchend", handleTouchEnd);
      element.removeEventListener("touchcancel", handleTouchEnd);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onSelect]);

  function handlePointerDown(
    event: PointerEvent<HTMLElement>
  ) {
    suppressClick.current = false;

    if (
      event.pointerType !== "mouse" ||
      event.button !== 0
    ) return;

    stopMotion();
    touchScrolling.current = false;

    const position = isVertical()
      ? event.clientY
      : event.clientX;

    drag.current = {
      pointerId: event.pointerId,
      start: position,
      scroll: getPosition(event.currentTarget),
      lastPosition: position,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
    };
  }

  function handlePointerMove(
    event: PointerEvent<HTMLElement>
  ) {
    const state = drag.current;

    if (state.pointerId !== event.pointerId) return;

    const element = event.currentTarget;

    const position = isVertical()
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

    const now = performance.now();
    const elapsed = Math.max(1, now - state.lastTime);

    const velocity =
      (state.lastPosition - position) / elapsed;

    state.velocity =
      state.velocity * 0.55 + velocity * 0.45;

    state.lastPosition = position;
    state.lastTime = now;

    setPosition(element, state.scroll - delta);
    scheduleVisuals();
  }

  function finishDrag(
    event: PointerEvent<HTMLElement>
  ) {
    const state = drag.current;

    if (state.pointerId !== event.pointerId) return;

    const element = event.currentTarget;
    const moved = state.moved;

    const velocity =
      performance.now() - state.lastTime > 100
        ? 0
        : state.velocity;

    state.pointerId = -1;

    delete element.dataset.dragging;

    if (element.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }

    if (moved) {
      suppressClick.current = true;

      if (event.type === "pointercancel") {
        selectNearest();
      } else {
        startMomentum(velocity);
      }
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLElement>
  ) {
    const index = chapters.findIndex(
      (chapter) => chapter.id === activeChapterId
    );

    let next = index;

    if (
      event.key === (
        isVertical() ? "ArrowDown" : "ArrowRight"
      )
    ) {
      next++;
    } else if (
      event.key === (
        isVertical() ? "ArrowUp" : "ArrowLeft"
      )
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
    const marker = getMarkers(event.currentTarget)[next];

    if (!chapter || !marker) return;

    touchScrolling.current = false;

    onSelect(chapter.id);
    centreMarker(marker);

    marker.focus({ preventScroll: true });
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
              type="button"
              className={styles.item}
              data-chapter-id={chapter.id}
              data-active={isActive}
              data-past={
                index < chapters.findIndex(
                  (entry) => entry.id === activeChapterId
                )
              }
              aria-current={isActive ? "step" : undefined}
              onClick={(event) => {
                touchScrolling.current = false;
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
