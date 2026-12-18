"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About me", href: "/about", ready: false },
  { label: "Experience", href: "/experience", ready: false },
  { label: "Projects", href: "/projects", ready: false },
  { label: "Perspectives", href: "/perspectives", ready: false },
  { label: "Photography", href: "/photography", ready: false },
  { label: "My story", href: "/story", ready: true },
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
          Tom Schorel<span>.</span>
        </Link>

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
      </header>

      {/* ========================================
          MAIN INTRODUCTION
          ======================================== */}

      <section className="hero">
        <div className="identity">
          <button
            className="portrait"
            aria-label="Open personal profile"
            aria-expanded={panel === "profile"}
            onClick={() => {
              setPreview(null);
              setPanel(
                panel === "profile" ? null : "profile"
              );
            }}
          >
            <Image
              src="/img/landing/tom_big.jpg"
              alt="Tom Schorel"
              fill
              sizes="100px"
              className="portrait-image"
            />
          </button>

          <span className="eyebrow">
            A personal space
          </span>
        </div>

        <h1>
          Life is a<br />
          work in progress.
        </h1>

        <p className="introduction">
          Ideas, experiences and everything in between.
        </p>

        {/* Story Mode entry point */}

        <Link
          href="/story"
          className="glass story-button"
        >
          <span className="portal" aria-hidden="true">
            ↗
          </span>

          <span className="story-label">
            <strong>Explore my story</strong>
            <small>2006 to the present</small>
          </span>

          <span
            className="story-arrow"
            aria-hidden="true"
          >
            →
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
        <section
          className="glass floating-panel profile-card"
          aria-label="Personal profile"
        >
          <button
            className="close-button"
            aria-label="Close profile"
            onClick={closePanels}
          >
            ×
          </button>

          <div className="card-portrait">
            <Image
              src="/img/landing/tom_big.jpg"
              alt="Tom Schorel"
              fill
              sizes="80px"
              className="portrait-image"
            />
          </div>

          <span className="eyebrow">
            Personal profile
          </span>

          <h2>Tom Schorel</h2>

          <p>Melbourne, Australia</p>

          <div className="card-divider" />

          <div className="contact-links">
            <a href="mailto:hello@tomschorel.com">
              hello@tomschorel.com
            </a>

            <a
              href="https://www.linkedin.com/in/tomschorel/"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-link"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  width="24"
                  height="24"
                  rx="3"
                  fill="#0A66C2"
                />

                <path
                  fill="#ffffff"
                  d="M5.2 9h3v10h-3zM6.7 4.3a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5zM10.3 9h2.9v1.4h.04a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V19h-3v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V19h-3z"
                />
              </svg>

              <span>LinkedIn</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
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
                <span aria-hidden="true">↗</span>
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
                <span aria-hidden="true">↗</span>
              </a>
            )
          )}

          <button
            onClick={() => setPanel("profile")}
          >
            Contact
            <span aria-hidden="true">↗</span>
          </button>
        </nav>
      )}

      {/* ========================================
          UNBUILT DESTINATION PREVIEWS
          ======================================== */}

      {preview && (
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
          Photography by Pixabay / Pexels ↗
        </a>

        <span>© Tom Schorel</span>
      </footer>
    </main>
  );
}
