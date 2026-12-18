import styles from "../Chapter.module.css";
import local from "./Seoul.module.css";

export default function Seoul() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>
          Seoul&apos;s Startup Scene
        </span>

        <h1 className={styles.headline}>
          A city of possibilities.
        </h1>

        <p className={styles.description}>
          Seoul was an extraordinary environment in which to explore
          new ideas. Beyond the automotive industry, I became
          increasingly interested in entrepreneurship, international
          distribution, technology and the opportunities that emerge
          when different markets and cultures intersect.
        </p>
      </div>
    </section>
  );
}
