import styles from "../Chapter.module.css";
import local from "./Dsmile.module.css";

export default function Dsmile() {
  return (
    <section className={`${styles.chapter} ${local.environment}`}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>Dsmile</span>

        <h1 className={styles.headline}>
          Building more than a product.
        </h1>

        <p className={styles.description}>
          Bringing an oral healthcare product to market meant
          building much more than the product itself. Manufacturing,
          supply chains, clinical relationships, distribution and
          commercial strategy all needed to work together.
          Dsmile became an exercise in connecting these individual
          systems into a functioning business.
        </p>
      </div>
    </section>
  );
}
