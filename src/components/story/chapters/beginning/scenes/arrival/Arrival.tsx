import Reveal from "@/components/story/storytelling/motion/Reveal";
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
      <Reveal className={styles.map}>
        <StoryTile>
          <ArrivalMap />
        </StoryTile>
      </Reveal>

      <Reveal
        className={styles.identity}
        direction="right"
      >
        <StoryTile variant="transparent">
          <p>{content.birthplace}</p>
          <p>{content.childhood}</p>
        </StoryTile>
      </Reveal>

      <div className={styles.statements}>
        {content.statements.map((statement) => (
          <Reveal key={statement}>
            <p>{statement}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
