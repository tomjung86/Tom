import Link from "next/link";
import styles from "./CareerPanel.module.css";

const expertise = [
  {
    title: "Commercial Growth",
    description: "Revenue, profitability and commercial strategy.",
  },
  {
    title: "General Management",
    description: "Leadership, accountability and business performance.",
  },
  {
    title: "Market Development",
    description: "Market entry, distribution and strategic partnerships.",
  },
  {
    title: "Operations & Transformation",
    description: "Operating models, supply chain and operational scale.",
  },
  {
    title: "Strategy & Decision-Making",
    description: "Market intelligence, commercial evaluation and execution.",
  },
];

const highlights = [
  {
    company: "Eurocars",
    category: "International business",
    headline: "US$50M",
    description: "Peak annual revenue",
    detail: "400+ vehicles across international markets.",
  },
  {
    company: "SHAPEit",
    category: "Education technology",
    headline: "Innovation",
    description: "Product & commercial development",
    detail: "Visual learning methodology and market validation.",
  },
  {
    company: "Dsmile",
    category: "Consumer healthcare",
    headline: "Transformation",
    description: "Commercial & operational leadership",
    detail: "Enterprise partnerships and scalable operating models.",
  },
];

export default function CareerPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <section
      className={styles.backdrop}
      onClick={onClose}
    >
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            Career overview
          </span>

          <button
            type="button"
            className={styles.close}
            aria-label="Close career overview"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div className={styles.content}>
          <section className={styles.intro}>
            <span className={styles.name}>Tom Schorel</span>

            <h1 id="career-title">
              Commercial Growth &amp;<br />
              Operations Executive.
            </h1>

            <p>
              Twenty years of international experience
              across entrepreneurship, business transformation,
              strategic partnerships and operational leadership.
            </p>

            <div className={styles.regions}>
              <span>Europe</span>
              <i />
              <span>Asia</span>
              <i />
              <span>Australia</span>
            </div>
          </section>

          <section className={styles.current}>
            <div className={styles.currentIdentity}>
              <span className={styles.eyebrow}>
                Current engagement
              </span>
              <h2>Uber</h2>
              <span>Australia &amp; New Zealand</span>
            </div>

            <div className={styles.currentDescription}>
              <h3>Premium Fleet Partnerships</h3>
              <p>
                Commercial strategy, product-market fit,
                market development and scalable
                partnership models.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.eyebrow}>
              Areas of expertise
            </h2>

            <div className={styles.expertise}>
              {expertise.map((item, index) => (
                <article key={item.title}>
                  <span className={styles.number}>
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.eyebrow}>
              Selected career highlights
            </h2>

            <div className={styles.highlights}>
              {highlights.map((item) => (
                <article key={item.company}>
                  <span className={styles.company}>
                    {item.company}
                  </span>
                  <span className={styles.category}>
                    {item.category}
                  </span>
                  <h3>{item.headline}</h3>
                  <h4>{item.description}</h4>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <footer className={styles.footer}>
            <div>
              <span className={styles.eyebrow}>
                Beyond the overview
              </span>
              <h3>Twenty years of building.</h3>
              <p>Explore the story behind the experience.</p>
            </div>

            <Link
              href="/story"
              className={styles.journey}
              onClick={onClose}
            >
              Explore journey <span>↗︎</span>
            </Link>
          </footer>
        </div>
      </div>
    </section>
  );
}
