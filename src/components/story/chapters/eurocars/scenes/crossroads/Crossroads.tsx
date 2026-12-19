import StickyScene from
  "@/components/story/storytelling/canvas/StickyScene";

import ScrollMotion from
  "@/components/story/storytelling/motion/ScrollMotion";

import BoutiqueDealership from
  "../../illustrations/BoutiqueDealership";

import styles from "./Crossroads.module.css";

export default function Crossroads() {
  return (
    <section className={styles.scene}>
      <ScrollMotion effect="rise" className={styles.reflection}>
        <p className={styles.eyebrow}>A changing landscape</p>

        <h2>Eurocars was a highly opportunistic business.</h2>

        <p className={styles.supporting}>
          It was built around a particular set of market conditions.
          And those conditions were changing.
        </p>
      </ScrollMotion>

      <StickyScene sceneId="boutique-dealership" duration={3800} className={styles.sequence}>
        <div className={styles.composition}>
          <div className={styles.proposition}>
            <p className={styles.eyebrow}>The natural next step</p>
            <h2>A boutique dealership.</h2>
          </div>

          <div className={styles.horizon} aria-hidden="true">
            <span />
          </div>

          <div className={styles.architecture}>
            <BoutiqueDealership />
          </div>

          <p className={styles.investment}>
            A permanent showroom.
            <br />
            An investment of several million dollars.
          </p>
        </div>
      </StickyScene>

      <ScrollMotion effect="rise" className={styles.age}>
        <p>I was still in my mid-twenties.</p>
      </ScrollMotion>

      <div className={styles.decision}>
        <ScrollMotion effect="rise">
          <p>
            Did I want to spend the next decade building
            an automotive business?
          </p>
        </ScrollMotion>

        <ScrollMotion effect="rise">
          <p className={styles.question}>
            Or was there more I wanted to explore?
          </p>
        </ScrollMotion>
      </div>

      <ScrollMotion effect="rise" className={styles.closing}>
        <span className={styles.line} aria-hidden="true" />
        <h2>I chose to broaden my horizon.</h2>
        <span className={styles.line} aria-hidden="true" />
      </ScrollMotion>
    </section>
  );
}
