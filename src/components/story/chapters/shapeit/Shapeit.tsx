import styles from "../Chapter.module.css";
import local from "./Shapeit.module.css";

export default function Shapeit() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>SHAPEit</span>

        <h1 className={styles.headline}>
          What if grammar had a shape?
        </h1>

        <p className={styles.description}>
          Language is an intricate system, yet the way we teach it
          often makes that system unnecessarily difficult to see.
          SHAPEit began with a different idea: representing grammar
          visually, making abstract linguistic relationships tangible
          and intuitive. The methodology was eventually piloted
          across more than fifty schools.
        </p>
      </div>
    </section>
  );
}
