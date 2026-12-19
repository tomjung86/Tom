"use client";

import AboutPanel from "../components/about/AboutPanel";
import ContactPanel from "../components/navigation/ContactPanel";
import CareerPanel from "../components/career/CareerPanel";
import { chapters } from "@/content/story/chapters";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About me", href: "/about", ready: false },
  { label: "Career", href: "/career", ready: false },
  { label: "Journey", href: "/story", ready: true },
];

export default function Home() {
  const [panel, setPanel] = useState<
    "profile" | "menu" | null
  >(null);

  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        setPreview(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closePanels() {
    setPanel(null);
    setPreview(null);
  }

  function openPreview(label: string) {
    setPanel(null);
    setPreview(label);
  }

  return (
    <main className="landing">

      {/* ========================================
          BACKGROUND
          ======================================== */}

      <div className="scenery" aria-hidden="true">
        <Image
          src="/img/landing/pexels-pixabay-237211.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          className="scenery-image"
        />
      </div>

      <div
        className="scenery-overlay"
        aria-hidden="true"
      />

      {/* ========================================
          TOP NAVIGATION
          ======================================== */}

      <header className="topbar">
        <Link href="/" className="wordmark">
          Tom<span>.</span>
        </Link>

        <div className="topbar-actions">
          <button
          className="glass menu-button"
          aria-expanded={panel === "menu"}
          onClick={() => {
            setPreview(null);
            setPanel(panel === "menu" ? null : "menu");
          }}
        >
          Menu
          <span aria-hidden="true">
            {panel === "menu" ? "×" : "☰"}
          </span>
        </button>
        </div>
      </header>

      {/* ========================================
          MAIN INTRODUCTION
          ======================================== */}

      <section className="hero">
        <button
          type="button"
          className="identity identity-button"
          aria-label="View Tom Schorel's personal profile"
          aria-expanded={panel === "profile"}
          onClick={() => {
            setPreview(null);
            setPanel(
              panel === "profile" ? null : "profile"
            );
          }}
        >
          <span className="portrait">
            <Image
              src="/img/landing/tom_big.jpg"
              alt=""
              fill
              sizes="100px"
              className="portrait-image"
            />
          </span>

          <span className="identity-details">
            <strong>Tom Schorel</strong>
            <span>
              Melbourne, Australia
              <svg
                className="identity-info"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5" />
                <circle
                  cx="12"
                  cy="7.5"
                  r="0.9"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </span>
          </span>
        </button>

        <h1>
          <span>Entrepreneur.</span>
          <span>Builder.</span>
          <span className="headline-soft">
            Curious by nature.
          </span>
        </h1>

        <p className="introduction">
          A little about work, life and everything in between.
        </p>

        {/* Story Mode entry point */}

        <Link href="/story" className="journey-entry">
          <span className="journey-portal" aria-hidden="true">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 24 24 8M10 8h14v14" />
            </svg>
          </span>

          <span className="journey-content">
            <strong>Career journey</strong>
            <small>2006 to the present · Interactive</small>

            <span className="journey-track" aria-hidden="true">
              {Array.from({ length: chapters.length }, (_, index) => (
                <span key={index} className="journey-marker" />
              ))}
            </span>
          </span>
        </Link>
      </section>

      {/* ========================================
          PANEL DISMISS LAYER
          ======================================== */}

      {(panel || preview) && (
        <button
          className="dismiss-layer"
          aria-label="Close open panel"
          onClick={closePanels}
        />
      )}

      {/* ========================================
          PERSONAL BUSINESS CARD
          ======================================== */}

      {panel === "profile" && (
        <ContactPanel onClose={closePanels} />
      )}

      {/* ========================================
          WEBSITE NAVIGATION
          ======================================== */}

      {panel === "menu" && (
        <nav
          className="glass floating-panel navigation"
          aria-label="Main navigation"
        >
          <span className="eyebrow">Explore</span>

          {navigation.map((item) =>
            item.ready ? (
              <Link
                key={item.href}
                href={item.href}
                onClick={closePanels}
              >
                {item.label}
                <span aria-hidden="true">↗︎</span>
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  openPreview(item.label);
                }}
              >
                {item.label}
                <span aria-hidden="true">↗︎</span>
              </a>
            )
          )}

          <div className="menu-contact-section">
            <button
              type="button"
              className="menu-contact-button"
              onClick={() => setPanel("profile")}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span>Contact</span>
            </button>
          </div>
        </nav>
      )}

      {/* ========================================
          UNBUILT DESTINATION PREVIEWS
          ======================================== */}

      {preview === "About me" && (
        <AboutPanel onClose={closePanels} />
      )}

      {preview === "Career" && (
        <CareerPanel onClose={closePanels} />
      )}

      {preview && preview !== "Career" && preview !== "About me" && (
        <section
          className="glass floating-panel preview-panel"
          aria-label={preview}
        >
          <button
            className="close-button"
            aria-label="Close preview"
            onClick={closePanels}
          >
            ×
          </button>

          <span className="eyebrow">
            Under development
          </span>

          <h2>{preview}</h2>

          <p>
            This part of the experience is coming soon.
          </p>
        </section>
      )}

      {/* ========================================
          PHOTOGRAPHY ATTRIBUTION
          ======================================== */}

      <footer className="bottom-bar">
        <a
          href="https://www.pexels.com/photo/buildings-and-body-of-water-during-golden-hour-237211/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Photography by Pixabay / Pexels ↗︎
        </a>

        <span>© Tom Schorel</span>
      </footer>
    </main>
  );
}
