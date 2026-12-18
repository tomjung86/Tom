import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import StoryTile from "@/components/story/storytelling/tiles/StoryTile";
import { beginningContent } from "@/content/story/beginning/content";

import ArrivalMap from "../../illustrations/ArrivalMap";

import styles from "./Arrival.module.css";

export default function Arrival() {
  const content = beginningContent.arrival;

  return (
    <section
      id="beginning-arrival"
      className={styles.scene}
      aria-label="Moving to South Korea"
    >
      <StickyScene>
        <div className={styles.journey}>
          <div className={styles.map}>
            <StoryTile>
              <ArrivalMap />
            </StoryTile>
          </div>

          <div className={styles.identity}>
            <p>{content.birthplace}</p>
            <p>{content.childhood}</p>
          </div>
        </div>
      </StickyScene>

      <div className={styles.statements}>
        {content.statements.map((statement) => (
          <ScrollMotion
            key={statement}
            effect="rise"
          >
            <p>{statement}</p>
          </ScrollMotion>
        ))}
      </div>
    </section>
  );
}
