"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import styles from "./StickyScene.module.css";

interface StickySceneProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  sceneId?: string;
}

interface ReadingState {
  direction: 1 | -1;
  fast: boolean;
}

interface ReadingMonitor {
  state: ReadingState;
  subscribe: (
    listener: (state: ReadingState) => void
  ) => () => void;
}

const monitors = new WeakMap<HTMLElement, ReadingMonitor>();

function getMonitor(root: HTMLElement): ReadingMonitor {
  const existing = monitors.get(root);

  if (existing) return existing;

  const listeners = new Set<
    (state: ReadingState) => void
  >();

  const state: ReadingState = {
    direction: 1,
    fast: false,
  };

  let lastPosition = root.scrollTop;
  let lastTime = performance.now();
  let directionDistance = 0;
  let settleTimer = 0;

  function notify() {
    listeners.forEach((listener) => listener(state));
  }

  function handleScroll() {
    const now = performance.now();
    const position = root.scrollTop;
    const distance = position - lastPosition;
    const elapsed = Math.max(8, now - lastTime);

    lastPosition = position;
    lastTime = now;

    if (Math.abs(distance) < 0.5) return;

    const direction = distance > 0 ? 1 : -1;

    if (direction === state.direction) {
      directionDistance = 0;
    } else {
      directionDistance += Math.abs(distance);

      if (directionDistance >= 24) {
        state.direction = direction;
        directionDistance = 0;
      }
    }

    state.fast =
      Math.abs(distance) / elapsed > 2.5;

    window.clearTimeout(settleTimer);

    settleTimer = window.setTimeout(() => {
      state.fast = false;
      notify();
    }, 160);

    notify();
  }

  const monitor: ReadingMonitor = {
    state,

    subscribe(listener) {
      if (listeners.size === 0) {
        lastPosition = root.scrollTop;
        lastTime = performance.now();
        directionDistance = 0;
        state.direction = 1;
        state.fast = false;

        root.addEventListener("scroll", handleScroll, {
          passive: true,
        });
      }

      listeners.add(listener);

      return () => {
        listeners.delete(listener);

        if (listeners.size === 0) {
          root.removeEventListener("scroll", handleScroll);
          window.clearTimeout(settleTimer);
        }
      };
    },
  };

  monitors.set(root, monitor);

  return monitor;
}

export default function StickyScene({
  children,
  className,
  duration = 3000,
  sceneId,
}: StickySceneProps) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = element.current;

    if (!target) return;

    const root = target.closest<HTMLElement>(
      "[data-story-viewport]"
    );

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const monitor = root ? getMonitor(root) : null;

    let frame = 0;
    let progress = 0;
    let destination = 1;
    let playbackRate = 1;
    let visible = false;
    let lastFrameTime: number | null = null;

    function render() {
      target?.style.setProperty(
        "--scene-progress",
        progress.toFixed(4)
      );
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);

      frame = 0;
      lastFrameTime = null;
    }

    function animate(time: number) {
      frame = 0;

      if (!visible || preference.matches) return;

      const elapsed = lastFrameTime === null
        ? 16
        : Math.min(50, time - lastFrameTime);

      lastFrameTime = time;

      const targetRate = monitor?.state.fast ? 6 : 1;

      playbackRate +=
        (targetRate - playbackRate) *
        Math.min(1, elapsed / 120);

      const distance =
        (elapsed * playbackRate) /
        Math.max(1, duration);

      if (destination > progress) {
        progress = Math.min(
          destination,
          progress + distance
        );
      } else {
        progress = Math.max(
          destination,
          progress - distance
        );
      }

      render();

      if (progress !== destination) {
        frame = requestAnimationFrame(animate);
      } else {
        lastFrameTime = null;
      }
    }

    function play() {
      if (
        frame ||
        !visible ||
        preference.matches ||
        progress === destination
      ) return;

      lastFrameTime = null;
      frame = requestAnimationFrame(animate);
    }

    function handleReading(state: ReadingState) {
      if (!visible || preference.matches) return;

      destination = state.direction === 1 ? 1 : 0;

      play();
    }

    function measure() {
      const height =
        root?.clientHeight ?? window.innerHeight;

      target?.style.setProperty(
        "--scene-viewport",
        height + "px"
      );
    }

    function handlePreference() {
      if (preference.matches) {
        stop();
        progress = 1;
        render();
      } else if (visible) {
        destination =
          monitor?.state.direction === -1 ? 0 : 1;

        play();
      }
    }

    measure();

    if (preference.matches) progress = 1;

    render();

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = visible;

        visible =
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.15;

        if (preference.matches) {
          stop();
          progress = 1;
          render();
          return;
        }

        if (!visible) {
          stop();

          if (!entry.isIntersecting) {
            const viewportTop =
              entry.rootBounds?.top ?? 0;

            progress =
              entry.boundingClientRect.bottom <=
              viewportTop ? 1 : 0;

            render();
          }

          return;
        }

        if (!wasVisible) {
          destination =
            monitor?.state.direction === -1 ? 0 : 1;

          playbackRate = 1;

          play();
        }
      },
      {
        root,
        threshold: [0, 0.15],
      }
    );

    observer.observe(target);

    const unsubscribe =
      monitor?.subscribe(handleReading);

    const resize = new ResizeObserver(measure);

    if (root) resize.observe(root);

    window.addEventListener("resize", measure);

    preference.addEventListener(
      "change",
      handlePreference
    );

    return () => {
      observer.disconnect();
      resize.disconnect();
      unsubscribe?.();

      stop();

      window.removeEventListener("resize", measure);

      preference.removeEventListener(
        "change",
        handlePreference
      );
    };
  }, [duration]);

  return (
    <div
      ref={element}
      data-assisted-scene
      data-scene-id={sceneId}
      className={[
        styles.scene,
        className,
      ].filter(Boolean).join(" ")}
    >
      <div className={styles.sticky}>
        {children}
      </div>
    </div>
  );
}
