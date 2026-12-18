import styles from "./Opening.module.css";

export default function Opening() {
  return (
    <section
      className={styles.chapter}
      aria-labelledby="beginning-title"
    >
      <div className={styles.content}>
        <span className={styles.eyebrow}>
          The Beginning
        </span>

        <h1 id="beginning-title" className={styles.year}>
          2006
        </h1>

        <p className={styles.subtitle}>
          South Korea
        </p>
      </div>
    </section>
  );
}
