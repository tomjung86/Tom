import AnimatedNumber from "@/components/story/storytelling/motion/AnimatedNumber";
import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import CommercialExperience from "../../experiences/CommercialExperience";
import styles from "./Scale.module.css";

export default function Scale() {
  return (
    <section className={styles.scene} aria-label="Commercial scale">
      <ScrollMotion effect="rise">
        <h2 className={styles.heading}>At its peak.</h2>
      </ScrollMotion>

      <div className={styles.metrics}>
        <ScrollMotion effect="rise">
          <div className={styles.metric}>
            <strong><AnimatedNumber value={50} prefix="US$" suffix="M" duration={1200} /></strong>
            <span>Peak annual revenue</span>
          </div>
        </ScrollMotion>

        <ScrollMotion effect="rise">
          <div className={styles.metric}>
            <strong><AnimatedNumber value={12} duration={750} /></strong>
            <span>Vehicle buyers</span>
          </div>
        </ScrollMotion>

        <ScrollMotion effect="rise">
          <div className={styles.metric}>
            <strong><AnimatedNumber value={400} suffix="+" duration={1000} /></strong>
            <span>Vehicles sold</span>
          </div>
        </ScrollMotion>
      </div>

      <ScrollMotion effect="rise">
        <p className={styles.statement}>
          The economics were attractive.
          <br />
          The capital structure made the model scalable.
        </p>
      </ScrollMotion>
      <CommercialExperience />
    </section>
  );
}
