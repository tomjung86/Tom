"use client";

import { useEffect, useRef } from "react";
import styles from "./AnimatedNumber.module.css";

interface AnimatedNumberProps {
  value: number;
  from?: number | "currentYear";
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
}

export default function AnimatedNumber({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  duration = 900,
  decimals = 0,
}: AnimatedNumberProps) {
  const element = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = element.current;
    const output = digits.current;

    if (!target || !output) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const root = target.closest<HTMLElement>(
      "[data-story-viewport]"
    );

    let frame = 0;
    let visible = false;
    let startTime: number | null = null;

    function render(number: number) {
      if (output) {
        output.textContent = number.toFixed(decimals);
      }
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      startTime = null;
    }

    function animate(time: number) {
      if (startTime === null) startTime = time;

      const progress = Math.min(
        1,
        (time - startTime) / Math.max(1, duration)
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      const initial = from === "currentYear"
        ? new Date().getFullYear()
        : from;

      render(initial + (value - initial) * eased);

      if (progress < 1 && visible) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
        render(value);
      }
    }

    function play() {
      stop();

      if (preference.matches) {
        render(value);
        return;
      }

      render(
        from === "currentYear"
          ? new Date().getFullYear()
          : from
      );

      frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible =
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.25;

        if (nextVisible && !visible) {
          visible = true;
          play();
        } else if (!nextVisible && visible) {
          visible = false;
          stop();
          render(value);
        }
      },
      {
        root,
        threshold: [0, 0.25],
      }
    );

    function handlePreference() {
      if (preference.matches) {
        stop();
        render(value);
      }
    }

    observer.observe(target);

    preference.addEventListener(
      "change",
      handlePreference
    );

    return () => {
      observer.disconnect();
      stop();

      preference.removeEventListener(
        "change",
        handlePreference
      );
    };
  }, [value, from, duration, decimals]);

  const finalValue = value.toFixed(decimals);

  return (
    <span
      ref={element}
      className={styles.number}
      aria-label={prefix + finalValue + suffix}
      role="img"
    >
      <span
        className={styles.reserve}
        aria-hidden="true"
      >
        {prefix}{finalValue}{suffix}
      </span>

      <span
        className={styles.display}
        aria-hidden="true"
      >
        {prefix}
        <span ref={digits}>{finalValue}</span>
        {suffix}
      </span>
    </span>
  );
}
