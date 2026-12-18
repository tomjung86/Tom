"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import styles from "./Reveal.module.css";

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}

export default function Reveal({
  children,
  className,
  direction = "up",
}: RevealProps) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = element.current;

    if (!target) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const bounds = target.getBoundingClientRect();

    if (
      bounds.top < window.innerHeight &&
      bounds.bottom > 0
    ) {
      return;
    }

    target.dataset.reveal = "waiting";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        target.dataset.reveal = "visible";
        observer.disconnect();
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      delete target.dataset.reveal;
    };
  }, []);

  return (
    <div
      ref={element}
      className={[
        styles.reveal,
        className,
      ].filter(Boolean).join(" ")}
      data-reveal-direction={direction}
    >
      {children}
    </div>
  );
}
