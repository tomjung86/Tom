import Reveal from "@/components/story/storytelling/motion/Reveal";
import StoryTile from "@/components/story/storytelling/tiles/StoryTile";
import { beginningContent } from "@/content/story/beginning/content";

import SubwayStation from "../../illustrations/SubwayStation";

import styles from "./Seoul.module.css";

export default function Seoul() {
  const content = beginningContent.seoul;

  return (
    <section
      className={styles.scene}
      aria-label="Seoul in 2006"
    >
      <Reveal className={styles.label}>
        <p>{content.location} / {content.year}</p>
      </Reveal>

      <Reveal className={styles.station}>
        <StoryTile
          caption="Seoul subway · Illustrative reconstruction"
        >
          <SubwayStation />
        </StoryTile>
      </Reveal>

      <Reveal
        className={styles.language}
        direction="left"
      >
        <StoryTile
          variant="paper"
          rotation={-2}
        >
          <div className={styles.languageContent}>
            <span lang="ko">
              {content.alphabet}
            </span>

            <p>{content.statement}</p>
          </div>
        </StoryTile>
      </Reveal>
    </section>
  );
}
