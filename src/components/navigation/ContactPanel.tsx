"use client";

import Image from "next/image";

export default function ContactPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <section
          className="glass floating-panel profile-card"
          aria-label="Personal profile"
        >
          <button
            className="close-button"
            aria-label="Close profile"
            onClick={onClose}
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

          <h2>Tom Schorel</h2>

          <p>Melbourne, Australia</p>

          <div className="card-divider" />

          <div className="contact-links">
            <a
              href="mailto:hello@tomschorel.com"
              className="email-link"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>

              <span>hello@tomschorel.com</span>
              <span aria-hidden="true">↗︎</span>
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
              <span aria-hidden="true">↗︎</span>
            </a>
          </div>
        </section>
  );
}
