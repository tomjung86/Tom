"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import styles from "./ScrollMotion.module.css";

interface ScrollMotionProps {
  children: ReactNode;
  className?: string;
  effect?: "rise" | "scale" | "fade" | "none";
}

function findScrollContainer(
  element: HTMLElement
): HTMLElement | null {
  let parent = element.parentElement;

  while (parent) {
    const style = window.getComputedStyle(parent);

    if (
      /auto|scroll/.test(style.overflowY) &&
      parent.scrollHeight > parent.clientHeight
    ) {
      return parent;
    }

    parent = parent.parentElement;
  }

  return null;
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

export default function ScrollMotion({
  children,
  className,
  effect = "rise",
}: ScrollMotionProps) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = element.current;

    if (!target) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const root = findScrollContainer(target);
    const scrollTarget = root ?? window;

    let frame = 0;

    function update() {
      frame = 0;

      if (!target) return;

      if (preference.matches) {
        target.style.setProperty("--scroll-progress", "1");
        target.style.setProperty("--scroll-offset", "0px");
        target.style.setProperty("--scroll-scale", "1");
        target.style.setProperty("--scroll-opacity", "1");
        return;
      }

      const bounds = target.getBoundingClientRect();

      const rootBounds = root?.getBoundingClientRect();

      const top = rootBounds?.top ?? 0;
      const height = root?.clientHeight ?? window.innerHeight;

      const start = top + height * 0.94;
      const end = top + height * 0.24;

      const progress = clamp(
        (start - bounds.top) / Math.max(1, start - end)
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      target.style.setProperty(
        "--scroll-progress",
        progress.toFixed(4)
      );

      target.style.setProperty(
        "--scroll-offset",
        `${(1 - eased) * 42}px`
      );

      target.style.setProperty(
        "--scroll-scale",
        `${0.94 + eased * 0.06}`
      );

      target.style.setProperty(
        "--scroll-opacity",
        `${0.15 + eased * 0.85}`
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
        styles.motion,
        className,
      ].filter(Boolean).join(" ")}
      data-effect={effect}
    >
      <div className={styles.inner}>
        {children}
      </div>
    </div>
  );
}
