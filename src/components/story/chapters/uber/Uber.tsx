import styles from "../Chapter.module.css";
import local from "./Uber.module.css";

export default function Uber() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>Uber</span>

        <h1 className={styles.headline}>
          Building within a global platform.
        </h1>

        <p className={styles.description}>
          Working within a global mobility platform introduced
          a different entrepreneurial challenge. Developing premium
          fleet partnerships across Australia and New Zealand
          meant bringing together commercial relationships,
          operational processes and the infrastructure required
          to support sustainable growth.
        </p>
      </div>
    </section>
  );
}
