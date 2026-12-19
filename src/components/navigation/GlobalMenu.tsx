"use client";

import AboutPanel from "../about/AboutPanel";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import CareerPanel from "../career/CareerPanel";
import ContactPanel from "./ContactPanel";
import styles from "./GlobalMenu.module.css";

type Panel = "menu" | "career" | "about" | "contact" | null;

export default function GlobalMenu() {
  const [panel, setPanel] = useState<Panel>(null);

  const close = () => setPanel(null);

  useEffect(() => {
    if (!panel) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [panel]);

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.trigger}
        aria-label="Open main navigation"
        aria-expanded={panel === "menu"}
        onClick={() =>
          setPanel(panel === "menu" ? null : "menu")
        }
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>

      {panel && createPortal(
        <>
          {panel !== "career" && panel !== "about" && (
            <button
              className="dismiss-layer"
              aria-label="Close open panel"
              onClick={close}
            />
          )}

          {panel === "menu" && (
            <nav
              className={`glass floating-panel navigation ${styles.menu}`}
              aria-label="Main navigation"
            >
              <span className="eyebrow">Explore</span>

              <Link href="/" onClick={close}>
                Home <span aria-hidden="true">↗︎</span>
              </Link>

              <a
                href="/story"
                onClick={(event) => {
                  event.preventDefault();
                  close();
                }}
                aria-current="page"
              >
                Journey <span className={styles.activeDot} aria-hidden="true" />
              </a>

              <a
                href="#career"
                onClick={(event) => {
                  event.preventDefault();
                  setPanel("career");
                }}
              >
                Career <span aria-hidden="true">↗︎</span>
              </a>

              <a
                href="#about"
                onClick={(event) => {
                  event.preventDefault();
                  setPanel("about");
                }}
              >
                About me <span aria-hidden="true">↗︎</span>
              </a>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  setPanel("contact");
                }}
              >
                Contact <span aria-hidden="true">↗︎</span>
              </a>
            </nav>
          )}

          {panel === "about" && (
            <AboutPanel onClose={close} />
          )}

          {panel === "career" && (
            <CareerPanel onClose={close} />
          )}

          {panel === "contact" && (
            <ContactPanel onClose={close} />
          )}
        </>,
        document.body
      )}
    </div>
  );
}
