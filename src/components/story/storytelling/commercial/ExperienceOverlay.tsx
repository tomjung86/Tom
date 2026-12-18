"use client";

import {
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import styles from "./ExperienceOverlay.module.css";

export default function ExperienceOverlay({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement;

    if (!element) return;

    element.showModal();

    return () => {
      if (element.open) element.close();

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className={styles.header}>
        <span>{title}</span>

        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close commercial experience"
        >
          <span aria-hidden="true">×</span>
          Close
        </button>
      </header>

      <div className={styles.content}>
        {children}
      </div>
    </dialog>
  );
}
