import AnimatedNumber from "@/components/story/storytelling/motion/AnimatedNumber";
import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import { beginningContent } from "@/content/story/beginning/content";

import styles from "./Tutoring.module.css";

function Teacher({ color }: { color: string }) {
  return (
    <g>
      <circle cy="-27" r="9" fill="#d7b59b" />
      <path
        d="M-9 -27Q-12 -41 0 -40Q12 -41 9 -27Q0 -35 -9 -27Z"
        fill="#29292b"
      />
      <path
        d="M-10 -14L-19 9L-11 12L-7 0V17H7V0L11 12L19 9L10 -14Z"
        fill={color}
      />
      <path
        d="M-8 16L-10 39H-1L0 23L1 39H10L8 16Z"
        fill="#505b62"
      />
    </g>
  );
}

const groups = [
  { x: 190, y: 105, color: "#839784", clients: 15 },
  { x: 410, y: 105, color: "#b47e6d", clients: 12 },
  { x: 190, y: 305, color: "#536573", clients: 12 },
  { x: 410, y: 305, color: "#c3ad91", clients: 12 },
];

function GrowthIllustration() {
  return (
    <svg
      className={styles.diagram}
      viewBox="0 0 600 410"
      role="img"
      aria-label="One teacher with 15 paying clients grows into a team of four teachers serving more than 50 paying clients."
    >
      <g className={styles.connections}>
        <path
          d="M190 105H410V305H190Z M190 105L410 305 M410 105L190 305"
          fill="none"
          stroke="#eac5a1"
          strokeOpacity=".18"
          strokeDasharray="3 7"
        />
      </g>

      {groups.map((group, index) => (
        <g
          key={index}
          className={[
            styles.group,
            index === 0
              ? styles.original
              : styles.expansion,
          ].join(" ")}
          style={{
            "--group-index": index,
          } as React.CSSProperties}
        >
          <g transform={`translate(${group.x} ${group.y})`}>
            <circle
              r="83"
              fill="#eac5a1"
              fillOpacity=".025"
              stroke="#eac5a1"
              strokeOpacity=".1"
            />

            <Teacher color={group.color} />

            {Array.from(
              { length: group.clients },
              (_, client) => {
                const angle =
                  (client / group.clients) * Math.PI * 2
                  - Math.PI / 2;

                return (
                  <circle
                    key={client}
                    className={styles.customer}
                    cx={(Math.cos(angle) * 69).toFixed(3)}
                    cy={(Math.sin(angle) * 69).toFixed(3)}
                    r="3.6"
                    fill="#eac5a1"
                    style={{
                      "--customer-index": client,
                    } as React.CSSProperties}
                  />
                );
              }
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function Tutoring() {
  const content = beginningContent.tutoring;

  return (
    <section
      className={styles.scene}
      aria-label="Validation and growth of my first business"
    >
      <StickyScene sceneId="tutoring" duration={3200} className={styles.sequence}>
        <div className={styles.composition}>

          <GrowthIllustration />

          <div className={styles.results}>
            <div className={styles.validationResults}>
              <h2>{content.validation.heading}</h2>
              <div className={styles.metrics}>
                <div>
                  <strong><AnimatedNumber value={content.validation.teachers} duration={600} /></strong>
                  <span>Teacher</span>
                </div>
                <div>
                  <strong><AnimatedNumber value={content.validation.clients} duration={750} /></strong>
                  <span>Paying clients</span>
                </div>
              </div>

              <p>{content.validation.statement}</p>
            </div>

            <div className={styles.scaleResults}>
              <h2>{content.scale.heading}</h2>
              <div className={styles.metrics}>
                <div>
                  <strong><AnimatedNumber value={content.scale.teachers} duration={650} /></strong>
                  <span>Teachers</span>
                </div>
                <div>
                  <strong><AnimatedNumber value={content.scale.clients} suffix="+" duration={950} /></strong>
                  <span>Paying clients</span>
                </div>
              </div>

              <p>{content.scale.statement}</p>
            </div>
          </div>

        </div>
      </StickyScene>

      <ScrollMotion
        className={styles.closing}
        effect="rise"
      >
        <p>{content.closing}</p>
      </ScrollMotion>
    </section>
  );
}
