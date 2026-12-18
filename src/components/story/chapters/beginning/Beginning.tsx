import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import FirstIdea from "./scenes/first-idea/FirstIdea";
import StoryCanvas from "@/components/story/storytelling/canvas/StoryCanvas";
import ScrollInvitation from "@/components/story/storytelling/canvas/ScrollInvitation";

import Opening from "./scenes/opening/Opening";
import Arrival from "./scenes/arrival/Arrival";
import Seoul from "./scenes/seoul/Seoul";
import Tutoring from "./scenes/tutoring/Tutoring";

import styles from "./Beginning.module.css";

export default function Beginning() {
  return (
    <StoryCanvas>
      <div className={styles.opening}>
        <Opening />

        <div className={styles.invitation}>
          <ScrollInvitation targetId="beginning-arrival" />
        </div>
      </div>

      <Arrival />
      <Seoul />

      <ScrollMotion
        className={styles.entrepreneurialTransition}
        effect="rise"
      >
        <p>This is where my entrepreneurial journey began.</p>
      </ScrollMotion>
      <FirstIdea />
      <Tutoring />
    </StoryCanvas>
  );
}
