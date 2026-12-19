"use client";

import { useEffect, useRef } from "react";

import styles from "./ChapterNavigation.module.css";

export default function NavigationAwareness() {
  const anchor = useRef<HTMLSpanElement>(null);
  const cue = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const viewport = anchor.current?.closest<HTMLElement>(
      "[data-story-viewport]"
    );

    const shell = anchor.current?.closest<HTMLElement>(
      "[data-story-shell]"
    );

    const button = cue.current;

    if (!viewport || !shell || !button) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let finaleVisible = false;

    function setCue(visible: boolean) {
      if (!button) return;

      button.dataset.visible = String(visible);
      button.tabIndex = visible ? 0 : -1;
      button.setAttribute("aria-hidden", String(!visible));
    }

    function hasMore() {
      if (!viewport) return false;

      return (
        viewport.scrollHeight -
        viewport.clientHeight -
        viewport.scrollTop > 24
      );
    }

    function revealCue() {
      setCue(!finaleVisible && hasMore());
    }

    function scheduleCue() {
      clearTimeout(timer);
      setCue(false);

      if (!finaleVisible && hasMore()) {
        timer = setTimeout(revealCue, 2500);
      }
    }

    function updateFinale() {
      if (!viewport || !shell) return;

      const finale = viewport.querySelector<HTMLElement>(
        "[data-chapter-finale]"
      );

      const bounds = finale?.getBoundingClientRect();
      const view = viewport.getBoundingClientRect();

      const visibleHeight = bounds
        ? Math.max(
            0,
            Math.min(bounds.bottom, view.bottom) -
            Math.max(bounds.top, view.top)
          )
        : 0;

      const visible = visibleHeight >= 100;

      if (visible !== finaleVisible) {
        finaleVisible = visible;
        shell.dataset.finaleVisible = String(visible);

        if (visible) {
          clearTimeout(timer);
          setCue(false);
        } else {
          scheduleCue();
        }
      }
    }

    function onScroll() {
      updateFinale();
      scheduleCue();
    }

    function onResize() {
      updateFinale();
      scheduleCue();
    }

    function advance() {
      if (!viewport) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      viewport.scrollBy({
        top: viewport.clientHeight * .75,
        behavior: reduced ? "instant" : "smooth",
      });
    }

    shell.dataset.finaleVisible = "false";

    viewport.addEventListener("scroll", onScroll, {
      passive: true,
    });

    button.addEventListener("click", advance);

    const observer = new ResizeObserver(onResize);
    observer.observe(viewport);

    for (const child of viewport.children) {
      if (child !== button) observer.observe(child);
    }

    updateFinale();
    revealCue();

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      viewport.removeEventListener("scroll", onScroll);
      button.removeEventListener("click", advance);
      delete shell.dataset.finaleVisible;
    };
  }, []);

  return (
    <>
      <span ref={anchor} hidden aria-hidden="true" />

      <button
        ref={cue}
        type="button"
        className={styles.scrollCue}
        data-visible="false"
        aria-hidden="true"
        tabIndex={-1}
        aria-label="Scroll further through this chapter"
      >
        <span>Scroll to explore</span>

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </>
  );
}
