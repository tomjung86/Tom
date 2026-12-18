"use client";

import { useEffect, useRef } from "react";

export default function ReadingProgress() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const viewport = anchor.current?.closest<HTMLElement>(
      "[data-story-viewport]"
    );

    if (!viewport) return;

    let frame = 0;

    function update() {
      frame = 0;

      if (!viewport) return;

      const distance =
        viewport.scrollHeight - viewport.clientHeight;

      const progress = distance > 0
        ? Math.max(
            0,
            Math.min(1, viewport.scrollTop / distance)
          )
        : 0;

      document.documentElement.style.setProperty(
        "--story-reading-progress",
        progress.toFixed(4)
      );
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    }

    viewport.scrollTop = 0;

    viewport.addEventListener("scroll", schedule, {
      passive: true,
    });

    const observer = new ResizeObserver(schedule);

    observer.observe(viewport);

    for (const child of viewport.children) {
      observer.observe(child);
    }

    update();

    return () => {
      viewport.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);

      document.documentElement.style.removeProperty(
        "--story-reading-progress"
      );
    };
  }, []);

  return <span ref={anchor} hidden aria-hidden="true" />;
}
