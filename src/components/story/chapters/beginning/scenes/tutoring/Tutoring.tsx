import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import { beginningContent } from "@/content/story/beginning/content";

import styles from "./Tutoring.module.css";

export default function Tutoring() {
  const content = beginningContent.tutoring;

  return (
    <section
      className={styles.scene}
      aria-label="Early English tutoring"
    >
      <ScrollMotion
        className={styles.heading}
        effect="scale"
      >
        <p>{content.year}</p>
        <h2>{content.heading}</h2>
      </ScrollMotion>

      <div className={styles.schedule}>
        <ScrollMotion className={styles.time}>
          <strong>{content.morning}</strong>
          <span>Morning calls</span>
        </ScrollMotion>

        <ScrollMotion className={styles.time}>
          <strong>{content.duration}</strong>
          <span>Per lesson</span>
        </ScrollMotion>

        <ScrollMotion className={styles.time}>
          <strong>{content.evening}</strong>
          <span>Evening calls</span>
        </ScrollMotion>
      </div>

      <ScrollMotion
        className={styles.clients}
        effect="scale"
      >
        <strong>~{content.clients}</strong>
        <span>Adult clients</span>
      </ScrollMotion>
    </section>
  );
}
