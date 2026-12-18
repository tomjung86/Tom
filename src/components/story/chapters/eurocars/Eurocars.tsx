import styles from "../Chapter.module.css";
import local from "./Eurocars.module.css";

export default function Eurocars() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>Eurocars</span>

        <h1 className={styles.headline}>
          Business without borders.
        </h1>

        <p className={styles.description}>
          What began with an opportunity in the automotive market
          developed into an international trading business connecting
          Europe and South Korea. Sourcing, negotiation, logistics
          and financial structures became the foundations of a
          business that operated across continents.
        </p>
      </div>
    </section>
  );
}
