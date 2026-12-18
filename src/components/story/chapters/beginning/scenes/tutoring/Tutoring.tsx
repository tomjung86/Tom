import Reveal from "@/components/story/storytelling/motion/Reveal";
import StoryTile from "@/components/story/storytelling/tiles/StoryTile";
import { beginningContent } from "@/content/story/beginning/content";

import styles from "./Tutoring.module.css";

export default function Tutoring() {
  const content = beginningContent.tutoring;

  return (
    <section
      className={styles.scene}
      aria-label="Early English tutoring"
    >
      <Reveal className={styles.heading}>
        <p>{content.year}</p>
        <h2>{content.heading}</h2>
      </Reveal>

      <Reveal className={styles.morning}>
        <StoryTile>
          <div className={styles.time}>
            <strong>{content.morning}</strong>
            <span>Morning calls</span>
          </div>
        </StoryTile>
      </Reveal>

      <Reveal className={styles.duration}>
        <StoryTile variant="paper" rotation={2}>
          <div className={styles.time}>
            <strong>{content.duration}</strong>
            <span>Per lesson</span>
          </div>
        </StoryTile>
      </Reveal>

      <Reveal className={styles.evening}>
        <StoryTile>
          <div className={styles.time}>
            <strong>{content.evening}</strong>
            <span>Evening calls</span>
          </div>
        </StoryTile>
      </Reveal>

      <Reveal className={styles.clients}>
        <strong>~{content.clients}</strong>
        <span>Adult clients</span>
      </Reveal>
    </section>
  );
}
