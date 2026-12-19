import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";

import Paperback from "../../illustrations/Paperback";
import PeriodPhone from "../../illustrations/PeriodPhone";

import styles from "./FirstIdea.module.css";

export default function FirstIdea() {
  return (
    <section
      className={styles.scene}
      aria-label="Recognising an entrepreneurial opportunity"
    >
      <ScrollMotion className={styles.heading} effect="scale">
        <p>South Korea / 2007</p>
        <h2>A country eager to learn English.</h2>
      </ScrollMotion>

      <StickyScene sceneId="first-idea" duration={2600}>
        <div className={styles.composition}>
          <div className={styles.market}>
            <div className={styles.demand}>
              <div className={styles.artwork}>
                <Paperback
                  title="English"
                  subtitle="CONVERSATION"
                  colour="#566a54"
                />
              </div>

              <p>Demand</p>
              <h3>English conversation.</h3>
            </div>

            <div className={styles.opportunity}>
              <div className={styles.connection} />

              <div className={styles.phone}>
                <PeriodPhone label="English lesson" />
              </div>

              <div className={styles.connection} />
            </div>

            <div className={styles.constraint}>
              <div className={styles.artwork}>
                <svg
                  viewBox="0 0 160 200"
                  role="img"
                  aria-label="Clock representing limited time"
                >
                  <circle
                    cx="80"
                    cy="100"
                    r="61"
                    fill="#1b1d22"
                    stroke="#777b82"
                    strokeWidth="2"
                  />

                  <circle
                    cx="80"
                    cy="100"
                    r="54"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity=".08"
                  />

                  {Array.from({ length: 12 }, (_, index) => (
                    <line
                      key={index}
                      x1="80"
                      y1="45"
                      x2="80"
                      y2={index % 3 === 0 ? 55 : 50}
                      stroke="#a4a4aa"
                      strokeWidth={index % 3 === 0 ? 2 : 1}
                      transform={`rotate(${index * 30} 80 100)`}
                    />
                  ))}

                  <path
                    d="M80 100L80 66M80 100L111 117"
                    stroke="#eac5a1"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <circle
                    cx="80"
                    cy="100"
                    r="4"
                    fill="#eac5a1"
                  />
                </svg>
              </div>

              <p>Constraint</p>
              <h3>Busy working lives.</h3>
            </div>
          </div>

          <div className={styles.insight}>
            <p>The opportunity</p>
            <h2>Why not over the phone?</h2>
          </div>
        </div>
      </StickyScene>
    </section>
  );
}
