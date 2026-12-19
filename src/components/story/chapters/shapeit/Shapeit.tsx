import BusinessStory from "./scenes/business/BusinessStory";
import DiscoveryStory from "./scenes/discovery/DiscoveryStory";
import StoryCanvas from "@/components/story/storytelling/canvas/StoryCanvas";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import ScrollInvitation from "@/components/story/storytelling/canvas/ScrollInvitation";

import styles from "./Shapeit.module.css";

function ShapeIdentity() {
  return (
    <svg
      className={styles.identity}
      viewBox="0 0 400 400"
      aria-hidden="true"
    >
      <g transform="translate(200 200)">
        <g className={styles.triangle}>
          <polygon
            points="0,-42 43,32 -43,32"
            fill="#8bb56a"
          />
        </g>

        <g className={styles.octagon}>
          <polygon
            points="-17,-40 17,-40 40,-17 40,17
                    17,40 -17,40 -40,17 -40,-17"
            fill="#e9a34f"
          />
        </g>

        <g className={styles.star}>
          <polygon
            points="0,-45 13,-15 44,-14
                    21,8 28,40 0,23
                    -28,40 -21,8 -44,-14 -13,-15"
            fill="#d96c69"
          />
        </g>

        <g className={styles.circle}>
          <circle r="39" fill="#6ba8d3" />
        </g>

        <g className={styles.diamond}>
          <polygon
            points="0,-46 46,0 0,46 -46,0"
            fill="#a28ac5"
          />
        </g>

        <g className={styles.square}>
          <rect
            x="-36" y="-36"
            width="72" height="72"
            rx="2"
            fill="#a9b0b5"
          />
        </g>
      </g>
    </svg>
  );
}

export default function Shapeit() {
  return (
    <StoryCanvas>
      <div className={styles.chapter}>
        <section className={styles.opening}>
          <div className={styles.openingContent}>
            <ShapeIdentity />

            <span className={styles.eyebrow}>
              South Korea
            </span>

            <h1 className={styles.title}><span className={styles.wordmarkLight}>SHAPE</span><span className={styles.wordmarkBold}>it</span></h1>

            <p className={styles.subtitle}>
              Making language visible.
            </p>
          </div>

          <ScrollInvitation targetId="shapeit-context" />
        </section>

        <section
          id="shapeit-context"
          className={styles.context}
        >
          <StickyScene
            sceneId="shapeit-context"
            duration={2400}
          >
            <div className={styles.editorial}>
              <span className={styles.eyebrow}>
                A changing Seoul
              </span>

              <h2>Exploring new possibilities.</h2>

              <p>
                After Eurocars, I became increasingly
                involved in Seoul&apos;s emerging startup
                community.
              </p>

              <p>
                Investing in startups, meeting founders
                and exchanging ideas exposed me to new
                ways of thinking about business.
              </p>

              <p className={styles.transition}>
                One idea brought me back to a problem
                I had encountered years earlier.
              </p>
            </div>
          </StickyScene>
        </section>
        <DiscoveryStory />
        <BusinessStory />
      </div>
    </StoryCanvas>
  );
}
