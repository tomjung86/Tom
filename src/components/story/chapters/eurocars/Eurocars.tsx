import StoryCanvas from "@/components/story/storytelling/canvas/StoryCanvas";

import Opening from "./scenes/opening/Opening";
import Discovery from "./scenes/discovery/Discovery";
import BusinessModel from "./scenes/business-model/BusinessModel";

import Scale from "./scenes/scale/Scale";
import Crossroads from "./scenes/crossroads/Crossroads";

import styles from "./Eurocars.module.css";

export default function Eurocars() {
  return (
    <StoryCanvas>
      <div className={styles.chapter}>
        <Opening />
        <Discovery />
        <BusinessModel />
        <Scale />
        <Crossroads />
      </div>
    </StoryCanvas>
  );
}
