"use client";

import { useEffect } from "react";
import Image from "next/image";
import styles from "./AboutPanel.module.css";

const traits = [
  {
    title: "Curiosity & understanding",
    text: "I rarely take things at face value. I enjoy exploring the underlying principles, understanding why something works and discovering what might be possible beyond its conventional application.",
  },
  {
    title: "Creativity & structure",
    text: "I enjoy the freedom of developing new ideas just as much as the discipline of bringing them to life. Whether designing a commercial model, building something myself or exploring a new technology, I find satisfaction in turning complexity into something coherent and practical.",
  },
  {
    title: "Precision & craftsmanship",
    text: "Playing classical piano has taught me to appreciate the relationship between technical precision and individual expression. I enjoy refining the smallest details while never losing sight of the composition as a whole. That appreciation extends to design, engineering and the craftsmanship behind everyday objects.",
  },
  {
    title: "Simplicity & experimentation",
    text: "Cooking is one of my favourite ways to unwind. I enjoy understanding ingredients, exploring traditional methods and experimenting with different approaches. Often, the best results come not from adding more, but from understanding what truly matters.",
  },
  {
    title: "Perspective & independence",
    text: "Having lived and worked across Europe, Asia and Australia, I've learned that there is rarely just one way to approach a problem. I value independent thinking, different perspectives and the freedom to remain curious, regardless of the environment I find myself in.",
  },
];

function Illustration({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 320 220"
      className={styles.art}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          <g className={styles.outerOrbit}>
            <circle cx="160" cy="110" r="83"
              strokeDasharray="3 9" opacity=".35" />
            <circle cx="243" cy="110" r="4"
              fill="currentColor" />
          </g>

          <g className={styles.layers}>
            {[68, 50, 32].map((r, i) => (
              <ellipse
                key={r}
                cx="160"
                cy={110 + (i - 1) * 16}
                rx={r}
                ry={r * .55}
                opacity={.4 + i * .2}
              />
            ))}
          </g>

          <circle cx="160" cy="110" r="6"
            fill="currentColor" />
          <path d="M160 20V200M70 110H250"
            strokeDasharray="2 8" opacity=".15" />
        </>
      )}

      {index === 1 && (
        <>
          <g opacity=".16">
            {Array.from({ length: 6 }, (_, i) => (
              <path key={i}
                d={`M${60 + i * 40} 30V190`} />
            ))}
            {Array.from({ length: 5 }, (_, i) => (
              <path key={i}
                d={`M60 ${30 + i * 40}H260`} />
            ))}
          </g>

          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x={108 + (i % 3) * 38}
              y={58 + Math.floor(i / 3) * 38}
              width="28"
              height="28"
              rx="3"
              fill="currentColor"
              className={styles.module}
              style={{
                animationDelay: `${i * .16}s`,
                fillOpacity: .08 + i * .025,
              }}
            />
          ))}
        </>
      )}

      {index === 2 && (
        <>
          {[0, 1, 2, 3, 4].map(i => (
            <path key={i}
              d={`M35 ${64 + i * 17}H285`}
              opacity=".23" />
          ))}

          {[
            [55, 132],
            [91, 115],
            [127, 98],
            [163, 81],
            [199, 98],
            [235, 64],
          ].map(([x, y], i) => (
            <g
              key={x}
              className={styles.note}
              style={{ animationDelay: `${i * .24}s` }}
            >
              <ellipse
                cx={x}
                cy={y}
                rx="9"
                ry="6"
                transform={`rotate(-18 ${x} ${y})`}
                fill="currentColor"
              />
              <path d={`M${x + 8} ${y}v-38`} />
            </g>
          ))}

          <path d="M55 164Q160 192 235 155"
            opacity=".45" />
        </>
      )}

      {index === 3 && (
        <>
          <g className={styles.ingredients}>
            {Array.from({ length: 12 }, (_, i) => {
              const a = i * Math.PI / 6;
              return (
                <circle
                  key={i}
                  cx={160 + Math.cos(a) * 77}
                  cy={110 + Math.sin(a) * 77}
                  r={3 + i % 4}
                  fill="currentColor"
                  opacity=".4"
                />
              );
            })}
          </g>

          <circle cx="160" cy="110" r="48"
            opacity=".65" />
          <circle cx="160" cy="110" r="36"
            opacity=".2" />
          <circle cx="160" cy="110" r="7"
            fill="currentColor"
            className={styles.essential} />
        </>
      )}

      {index === 4 && (
        <>
          <circle cx="160" cy="110" r="85"
            opacity=".15" />

          <g className={styles.perspective}>
            <path d="M160 35L230 76V151L160 192L90 151V76Z"
              opacity=".65" />
            <path d="M90 76L160 117L230 76M160 117V192" />
            <path d="M160 35V110L90 151M160 110L230 151"
              strokeDasharray="4 6" opacity=".35" />
            <circle cx="160" cy="117" r="4"
              fill="currentColor" />
          </g>

          <ellipse cx="160" cy="110" rx="113" ry="35"
            transform="rotate(-25 160 110)"
            strokeDasharray="3 7" opacity=".3" />
        </>
      )}
    </svg>
  );
}

export default function AboutPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <section
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        onClick={event => event.stopPropagation()}
      >
        <header className={styles.header}>
          <span className={styles.eyebrow}>About me</span>
          <button
            type="button"
            className={styles.close}
            aria-label="Close about me"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div className={styles.content}>
          <section className={styles.intro}>
            <div className={styles.constellation}>
              <div className={styles.mainPortrait}>
                <Image
                  src="/img/landing/tom_big.jpg"
                  alt="Tom Schorel"
                  fill
                  sizes="(max-width: 700px) 140px, 220px"
                  style={{
                    objectFit: "cover",
                    objectPosition: "50% 35%",
                  }}
                />
              </div>

              {[
                {
                  src: "/img/about/Tom_Dsmile1.png",
                  alt: "Tom on the manufacturing floor",
                  position: "65% 42%",
                },
                {
                  src: "/img/about/piano.JPG",
                  alt: "Tom playing the grand piano",
                  position: "25% 76%",
                },
                {
                  src: "/img/about/curious.JPG",
                  alt: "Tom examining product samples",
                  position: "38% 48%",
                },
                {
                  src: "/img/about/Antler.jpeg",
                  alt: "Tom speaking at Antler",
                  position: "53% 59%",
                },
              ].map((photo, index) => (
                <div
                  key={photo.src}
                  className={`${styles.memory} ${styles[`memory${index + 1}`]}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 700px) 85px, 140px"
                    style={{
                      objectFit: "cover",
                      objectPosition: photo.position,
                    }}
                  />
                </div>
              ))}
            </div>
            <span className={styles.eyebrow}>
              The person behind the journey
            </span>

            <h1 id="about-title">Driven by curiosity.</h1>

            <p>
              I&apos;ve always enjoyed understanding how things work,
              questioning assumptions and exploring how things
              could be done differently.
            </p>

            <p>
              My interests span many different subjects, from music
              and cooking to automotive engineering, architecture
              and technology. What connects them is a fascination
              with the relationship between individual details
              and the bigger picture.
            </p>
          </section>

          {traits.map((trait, index) => (
            <article key={trait.title} className={styles.trait}>
              <div className={styles.visual}>
                <Illustration index={index} />
              </div>

              <div className={styles.copy}>
                <span className={styles.eyebrow}>
                  0{index + 1}
                </span>
                <h2>{trait.title}</h2>
                <p>{trait.text}</p>
              </div>
            </article>
          ))}

          <footer className={styles.finale}>
            <h2>Curious by nature.</h2>
            <h2>Creative in thought.</h2>
            <h2>Practical in execution.</h2>
          </footer>
        </div>
      </section>
    </div>
  );
}
