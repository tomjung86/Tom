"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import styles from "./ScrollMotion.module.css";

interface ScrollMotionProps {
  children: ReactNode;
  className?: string;
  effect?: "rise" | "scale" | "fade" | "none";
}

export default function ScrollMotion({
  children,
  className,
  effect = "rise",
}: ScrollMotionProps) {
  const element = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = element.current;
    const inner = content.current;

    if (!target || !inner) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let observer: IntersectionObserver | null = null;

    function reveal() {
      target?.setAttribute("data-revealed", "true");
      observer?.disconnect();
    }

    if (
      effect === "none" ||
      preference.matches ||
      !("IntersectionObserver" in window)
    ) {
      reveal();
      return;
    }

    const bounds = inner.getBoundingClientRect();

    if (
      bounds.top < window.innerHeight &&
      bounds.bottom > 0
    ) {
      reveal();
      return;
    }

    try {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            reveal();
          }
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0,
        }
      );

      target.setAttribute("data-revealed", "false");
      observer.observe(inner);
    } catch {
      reveal();
    }

    function handlePreference() {
      if (preference.matches) reveal();
    }

    preference.addEventListener("change", handlePreference);

    return () => {
      observer?.disconnect();
      preference.removeEventListener(
        "change",
        handlePreference
      );
      target.removeAttribute("data-revealed");
    };
  }, [effect]);

  return (
    <div
      ref={element}
      className={[
        styles.motion,
        className,
      ].filter(Boolean).join(" ")}
      data-effect={effect}
    >
      <div ref={content} className={styles.inner}>
        {children}
      </div>
    </div>
  );
}
