import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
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
      <StickyScene>
        <div className={styles.stationScene}>
          <p className={styles.label}>
            {content.location} / {content.year}
          </p>

          <StoryTile
            caption="Seoul subway · Illustrative reconstruction"
          >
            <SubwayStation />
          </StoryTile>
        </div>
      </StickyScene>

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
