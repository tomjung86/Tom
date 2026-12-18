import styles from "../Chapter.module.css";
import local from "./Australia.module.css";

export default function Australia() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>A New Continent</span>

        <h1 className={styles.headline}>
          Starting somewhere new.
        </h1>

        <p className={styles.description}>
          Around Christmas 2018, I arrived in Melbourne.
          After years of living and working in South Korea,
          Australia offered a completely different perspective.
          There was a new country to explore, a different culture
          to understand and another chapter of life to build.
        </p>
      </div>
    </section>
  );
}
