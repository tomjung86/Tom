import PaperToPixels from "./scenes/paper-to-pixels/PaperToPixels";
import StoryCanvas from "@/components/story/storytelling/canvas/StoryCanvas";

import Opening from "./scenes/opening/Opening";
import Discovery from "./scenes/discovery/Discovery";
import Negotiation from "./scenes/negotiation/Negotiation";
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
        <Negotiation />
        <PaperToPixels />
        <BusinessModel />
        <Scale />
        <Crossroads />
      </div>
    </StoryCanvas>
  );
}
