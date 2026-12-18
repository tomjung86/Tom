import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import { beginningContent } from "@/content/story/beginning/content";

import styles from "./Seoul.module.css";

export default function Seoul() {
  const content = beginningContent.seoul;

  return (
    <section
      className={styles.scene}
      aria-label="Learning the Korean language"
    >
      <ScrollMotion
        className={styles.language}
        effect="scale"
      >
        <span lang="ko">
          {content.alphabet}
        </span>

        <p>{content.statement}</p>
      </ScrollMotion>
    </section>
  );
}
