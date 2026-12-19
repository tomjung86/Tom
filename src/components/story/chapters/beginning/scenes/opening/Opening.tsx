import AnimatedNumber from "@/components/story/storytelling/motion/AnimatedNumber";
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
          <AnimatedNumber
            value={2006}
            from="currentYear"
            duration={1200}
          />
        </h1>

        <p className={styles.subtitle}>
          South Korea
        </p>
      </div>
    </section>
  );
}
