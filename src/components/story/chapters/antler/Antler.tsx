import styles from "../Chapter.module.css";
import local from "./Antler.module.css";

export default function Antler() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>Antler</span>

        <h1 className={styles.headline}>
          Back to first principles.
        </h1>

        <p className={styles.description}>
          Returning to the earliest stages of venture creation
          provided an opportunity to explore problems from a
          different perspective. Rather than beginning with a
          product, the process began with questions, hypotheses
          and an exploration of where technology could create
          meaningful value.
        </p>
      </div>
    </section>
  );
}
