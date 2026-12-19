import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import { beginningContent } from "@/content/story/beginning/content";

import TwoWorlds from "../../illustrations/TwoWorlds";

import styles from "./Arrival.module.css";

export default function Arrival() {
  const content = beginningContent.arrival;

  return (
    <section
      id="beginning-arrival"
      className={styles.scene}
      aria-label="Moving to South Korea"
    >
      <StickyScene sceneId="two-worlds" duration={3200}>
        <div className={styles.journey}>
          <div className={styles.illustration}>
            <TwoWorlds />
          </div>

        </div>
      </StickyScene>

      <div className={styles.statements}>
        {content.statements.map((statement) => (
          <ScrollMotion key={statement} effect="rise">
            <p>{statement}</p>
          </ScrollMotion>
        ))}
      </div>
    </section>
  );
}
