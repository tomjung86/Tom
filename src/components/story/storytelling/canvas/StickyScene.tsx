"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import styles from "./StickyScene.module.css";

interface StickySceneProps {
  children: ReactNode;
  className?: string;
}

export default function StickyScene({
  children,
  className,
}: StickySceneProps) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = element.current;

    if (!target) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let root = target.parentElement;

    while (root) {
      const overflow = getComputedStyle(root).overflowY;

      if (
        /auto|scroll/.test(overflow) &&
        root.scrollHeight > root.clientHeight
      ) {
        break;
      }

      root = root.parentElement;
    }

    const scrollTarget = root ?? window;

    let frame = 0;

    function update() {
      frame = 0;

      if (!target) return;

      const viewportHeight =
        root?.clientHeight ?? window.innerHeight;

      const viewportTop =
        root?.getBoundingClientRect().top ?? 0;

      target.style.setProperty(
        "--scene-viewport",
        `${viewportHeight}px`
      );

      const bounds = target.getBoundingClientRect();

      const distance = Math.max(
        1,
        bounds.height - viewportHeight
      );

      const progress = preference.matches
        ? 1
        : Math.max(
            0,
            Math.min(
              1,
              (viewportTop - bounds.top) / distance
            )
          );

      target.style.setProperty(
        "--scene-progress",
        progress.toFixed(4)
      );
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    }

    scrollTarget.addEventListener("scroll", schedule, {
      passive: true,
    });

    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);

    const observer = new ResizeObserver(schedule);

    observer.observe(target);

    if (root) observer.observe(root);

    update();

    return () => {
      scrollTarget.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);

      observer.disconnect();

      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={element}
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
