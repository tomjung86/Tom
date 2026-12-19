import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";

import Dealership from "../../illustrations/dealership/Dealership";
import styles from "./Negotiation.module.css";

export default function Negotiation() {
  return (
    <section className={styles.scene} aria-label="Building European supplier relationships">
      <ScrollMotion effect="rise" className={styles.introduction}>
        <span className={styles.eyebrow}>Germany</span>
        <h2>Opportunity on the other side.</h2>
        <p>
          As the financial crisis unfolded, cancelled orders
          and unsold vehicles put pressure on European dealers.
        </p>
      </ScrollMotion>

      <StickyScene sceneId="dealer-negotiation" duration={5000} className={styles.sequence}>
        <div className={styles.composition}>
          <Dealership />

          <div className={styles.narrative}>
            <div className={styles.market}>
              <span className={styles.eyebrow}>The market</span>
              <h3>More cars. Fewer buyers.</h3>
            </div>

            <div className={styles.advantage}>
              <span className={styles.eyebrow}>My advantage</span>
              <h3>Near-native German.</h3>
              <p>And the ability to negotiate.</p>
            </div>

            <div className={styles.agreement}>
              <span className={styles.eyebrow}>A mutual opportunity</span>
              <h3>They had the cars.<br />I could find the customers.</h3>
            </div>
          </div>
        </div>
      </StickyScene>

      <ScrollMotion effect="rise" className={styles.closing}>
        <span className={styles.eyebrow}>The beginning of a relationship</span>
        <h2>It started with a few brochures.</h2>
      </ScrollMotion>
    </section>
  );
}
