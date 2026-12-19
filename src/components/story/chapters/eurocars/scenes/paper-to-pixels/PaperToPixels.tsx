import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import styles from "./PaperToPixels.module.css";

function CarProfile() {
  return (
    <g>
      <path
        d="M8 49 L14 36 L45 30 L65 12
           Q90 4 119 14 L144 31 L174 37
           Q186 40 188 51 L185 59 L8 59 Z"
        fill="#aeb8bf"
        stroke="#d7dfe2"
        strokeWidth="1.5"
      />
      <path
        d="M51 30 L70 16 Q90 10 116 19
           L134 31 Z"
        fill="#35434e"
      />
      <path
        d="M16 39 Q92 32 176 42"
        fill="none"
        stroke="#e3e7e9"
        opacity=".7"
      />
      {[43, 151].map((x) => (
        <g key={x}>
          <circle cx={x} cy="57" r="15" fill="#171c21" />
          <circle cx={x} cy="57" r="9" fill="#78838c" />
          <circle cx={x} cy="57" r="4" fill="#c5cdd1" />
        </g>
      ))}
    </g>
  );
}

function PaperToPixelsIllustration() {
  return (
    <svg
      viewBox="0 0 960 390"
      className={styles.illustration}
      role="img"
      aria-label="Printed automotive brochures, a fax machine with a signed contract, and a first-generation style iPad displaying a car."
    >
      <ellipse
        cx="480" cy="331" rx="440" ry="24"
        fill="#101418" opacity=".55"
      />

      {/* Printed automotive brochures */}
      <g className={styles.brochures}>
        <g transform="translate(62 132)">
          <rect
            x="0" y="12" width="205" height="145"
            rx="2" fill="#5d6c76"
            transform="rotate(-9 100 80)"
          />
          <rect
            x="12" y="8" width="205" height="145"
            rx="2" fill="#b5a38d"
            transform="rotate(7 100 80)"
          />
          <rect
            x="6" y="0" width="205" height="145"
            rx="2" fill="#dedbd3"
          />
          <rect
            x="13" y="8" width="191" height="96"
            fill="#35424b"
          />
          <g transform="translate(24 28) scale(.86)">
            <CarProfile />
          </g>
          <text
            x="20" y="121"
            fontSize="10"
            letterSpacing="3"
            fill="#39434b"
          >
            ASTON MARTIN
          </text>
          <path
            d="M20 131 H98 M20 136 H74"
            stroke="#969b9d"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* Fax machine and signed contract */}
      <g className={styles.fax}>
        <g transform="translate(350 90)">
          <g className={styles.contract}>
            <rect
              x="62" y="0" width="130" height="170"
              rx="2" fill="#e8e5dc"
            />
            <text
              x="127" y="22"
              fontSize="10"
              textAnchor="middle"
              letterSpacing="1.5"
              fill="#505a61"
            >
              SALES AGREEMENT
            </text>
            {[38, 48, 58, 78, 88, 98].map((y) => (
              <path
                key={y}
                d={"M76 " + y + " H178"}
                stroke="#a1a7a8"
                strokeWidth="2"
              />
            ))}
            <path
              d="M82 125 Q98 102 102 122
                 T119 117 Q132 100 124 126
                 L156 115"
              fill="none"
              stroke="#526c8a"
              strokeWidth="2"
            />
            <path
              d="M76 136 H178"
              stroke="#a1a7a8"
            />
          </g>

          <rect
            x="20" y="137" width="220" height="95"
            rx="12" fill="#8d989b"
          />
          <path
            d="M20 137 L42 109 H217 L240 137 Z"
            fill="#b5bdbb"
          />
          <rect
            x="47" y="118" width="166" height="8"
            rx="3" fill="#303a40"
          />
          <rect
            x="91" y="151" width="105" height="27"
            rx="3" fill="#34444a"
          />
          <rect
            x="100" y="157" width="87" height="14"
            rx="1" fill="#8eaa96"
          />
          <rect
            x="34" y="145" width="42" height="70"
            rx="16" fill="#d0d3cc"
          />
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x={103 + (i % 3) * 25}
              y={188 + Math.floor(i / 3) * 10}
              width="17" height="6"
              rx="2" fill="#d0d3cc"
            />
          ))}
          <circle
            cx="215" cy="200" r="5"
            fill="#9eb79d"
          />
        </g>
      </g>

      {/* First-generation tablet */}
      <g className={styles.tablet}>
        <g transform="translate(680 47)">
          <rect
            width="220" height="286" rx="21"
            fill="#aab2b8"
          />
          <rect
            x="3" y="3" width="214" height="280"
            rx="19" fill="#111619"
          />
          <rect
            x="21" y="25" width="178" height="236"
            rx="2" fill="#27333e"
          />
          <g className={styles.screen}>
            <rect
              x="21" y="25" width="178" height="236"
              rx="2" fill="#e0e3e1"
            />
            <rect
              x="21" y="25" width="178" height="20"
              fill="#8b9aa6"
            />
            <rect
              x="29" y="56" width="162" height="112"
              fill="#455663"
            />
            <g transform="translate(36 83) scale(.79)">
              <CarProfile />
            </g>
            <text
              x="33" y="188"
              fontSize="10"
              letterSpacing="2"
              fill="#39434b"
            >
              ASTON MARTIN
            </text>
            {[201, 210, 219].map((y) => (
              <path
                key={y}
                d={"M33 " + y + " H177"}
                stroke="#a0a9ad"
                strokeWidth="2"
              />
            ))}
            <rect
              x="33" y="232" width="66" height="14"
              rx="2" fill="#82939e"
            />
          </g>
          <circle
            cx="110" cy="273" r="7"
            fill="#20262b"
            stroke="#525b61"
          />
          <rect
            x="107" y="270" width="6" height="6"
            rx="1" fill="none" stroke="#818b92"
          />
        </g>
      </g>
    </svg>
  );
}

export default function PaperToPixels() {
  return (
    <section
      className={styles.scene}
      aria-label="From paper to pixels"
    >
      <StickyScene
        sceneId="paper-to-pixels"
        duration={2800}
      >
        <div className={styles.composition}>
          <header className={styles.heading}>
            <span>2007 to 2010</span>
            <h2>From paper to pixels.</h2>
          </header>

          <PaperToPixelsIllustration />

          <div className={styles.captions}>
            <span>Printed brochures</span>
            <span>Signed contracts by fax</span>
            <span>A new way to present cars</span>
          </div>

          <p className={styles.narrative}>
            Business was still remarkably analogue.
            Email was our primary digital communication tool,
            and signed contracts travelled between Europe
            and Korea by fax. In 2010, I discovered the
            visual impact of presenting cars on an iPad.
          </p>
        </div>
      </StickyScene>
    </section>
  );
}
