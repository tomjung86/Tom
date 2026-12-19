import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import { eurocarsContent } from "@/content/story/eurocars/content";

import Roadster from "../../illustrations/Roadster";
import styles from "./Discovery.module.css";

export default function Discovery() {
  const content = eurocarsContent.discovery;

  return (
    <section id="eurocars-discovery" className={styles.scene}>
      <ScrollMotion className={styles.introduction} effect="rise">
        <p>{content.introduction}</p>
      </ScrollMotion>

      <StickyScene sceneId="z4-discovery" duration={1800}>
        <div className={styles.vehicle}>
          <div className={styles.car}>
            <Roadster />
          </div>

          <p className={styles.model}>{content.vehicle}</p>

          <p className={styles.observation}>
            {content.observation}
          </p>
        </div>
      </StickyScene>

      <div className={styles.opportunity}>
        <ScrollMotion effect="rise">
          <p>{content.supply}</p>
        </ScrollMotion>

        <ScrollMotion effect="rise">
          <p>{content.demand}</p>
        </ScrollMotion>
      </div>
    </section>
  );
}
