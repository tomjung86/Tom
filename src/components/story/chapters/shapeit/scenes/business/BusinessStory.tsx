import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import styles from "./BusinessStory.module.css";

function ShapeSet({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points="15,0 30,28 0,28" fill="#8bb56a" />
      <polygon
        points="53,0 58,10 70,11 61,19 64,31
                53,24 42,31 45,19 36,11 48,10"
        fill="#d96c69"
      />
      <circle cx="91" cy="15" r="14" fill="#6ba8d3" />
      <polygon
        points="129,0 144,15 129,30 114,15"
        fill="#a28ac5"
      />
      <rect x="153" y="2" width="27" height="27"
        rx="2" fill="#a9b0b5" />
      <polygon
        points="197,1 209,1 217,9 217,21
                209,29 197,29 189,21 189,9"
        fill="#e9a34f"
      />
    </g>
  );
}

function Person({
  x,
  y,
  color = "#879ba7",
  scale = 1,
}: {
  x: number;
  y: number;
  color?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="43" rx="18" ry="5" fill="#11171b" />
      <path d="M-7 19 V39 M7 19 V39"
        stroke="#39454e" strokeWidth="8"
        strokeLinecap="round" />
      <rect x="-14" y="-10" width="28" height="34"
        rx="9" fill={color} />
      <circle cy="-23" r="12" fill="#c6a48b" />
      <path
        d="M-12 -23 Q-14 -39 0 -37 Q14 -37 12 -23
           Q0 -32 -12 -23"
        fill="#303138"
      />
    </g>
  );
}

function Classroom({
  x,
  y,
  digital = false,
}: {
  x: number;
  y: number;
  digital?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 165 H330 L365 195 H-35 Z"
        fill="#746b5e" />
      <path d="M-35 195 H365 V207 H-35 Z"
        fill="#46443f" />

      <rect width="330" height="165"
        rx="4" fill="#38454d" />

      <rect x="20" y="18" width="290" height="72"
        rx="4"
        fill={digital ? "#18232d" : "#d9ddd7"}
        stroke={digital ? "#718897" : "#8d9994"}
        strokeWidth="4" />

      <g transform="translate(49 38)">
        <ShapeSet />
      </g>

      <Person x={278} y={118}
        color="#9aab9c" scale={1.05} />

      {[0, 1].map((row) =>
        [0, 1, 2].map((column) => (
          <g
            key={`${row}-${column}`}
            transform={`translate(${35 + column * 77} ${112 + row * 48})`}
          >
            <Person
              x={0} y={0} scale={.58}
              color={["#8c9faa", "#ae8f78", "#a2a0b7"][column]}
            />
            <rect x="-22" y="6" width="45" height="19"
              rx="3" fill="#b3a28b" />
            <rect x="-11" y="9" width="22" height="12"
              rx="1"
              fill={digital ? "#283a48" : "#e4e0d5"} />
          </g>
        ))
      )}
    </g>
  );
}

function TestingEnvironment() {
  return (
    <svg viewBox="0 0 1000 510"
      className={styles.illustration}
      aria-hidden="true">
      <ellipse cx="500" cy="470" rx="440" ry="35"
        fill="#101519" />

      <g className={styles.firstClassroom}>
        <Classroom x={335} y={30} />
      </g>

      <g className={styles.replication}>
        <path
          d="M500 245 V265 H230 V285
             M500 265 H770 V285"
          stroke="#9aafba"
          strokeWidth="2"
          strokeDasharray="6 7"
          fill="none"
        />
        <Classroom x={65} y={285} />
        <Classroom x={605} y={285} digital />
      </g>
    </svg>
  );
}

function ProductEcosystem() {
  return (
    <svg viewBox="0 0 1000 640"
      className={styles.illustration}
      aria-hidden="true">

      <g stroke="#61737f" strokeWidth="1.5"
        strokeDasharray="5 7" fill="none">
        <path d="M500 320 L205 140" />
        <path d="M500 320 L500 120" />
        <path d="M500 320 L795 140" />
        <path d="M500 320 L205 500" />
        <path d="M500 320 L500 520" />
        <path d="M500 320 L795 500" />
      </g>

      <g className={styles.ecosystemCore}>
        <circle cx="500" cy="320" r="132"
          fill="#263139" stroke="#61717b" />
        <g transform="translate(391 273)">
          <ShapeSet />
        </g>
        <text x="500" y="343" textAnchor="middle"
          fill="#f5f3ef" fontSize="35"
          fontWeight="600"><tspan fontWeight="100">SHAPE</tspan><tspan fontWeight="700">it</tspan></text>
        <text x="500" y="372" textAnchor="middle"
          fill="#b6c0c7" fontSize="14">
          Core methodology
        </text>
      </g>

      <g className={styles.productOne}
        transform="translate(115 55)">
        <rect x="15" y="15" width="155" height="110"
          rx="5" fill="#657887" />
        <rect width="155" height="110"
          rx="5" fill="#e3dfd5" />
        <g transform="translate(15 27) scale(.57)">
          <ShapeSet />
        </g>
        <path d="M18 65 H132 M18 78 H110 M18 91 H125"
          stroke="#8c999d" strokeWidth="3" />
        <text x="90" y="160" textAnchor="middle"
          fill="#d8dfe2" fontSize="18">
          Learning materials
        </text>
      </g>

      <g className={styles.productTwo}
        transform="translate(414 28)">
        <rect x="0" y="8" width="82" height="116"
          rx="3" fill="#d5d0c5"
          transform="rotate(-8 41 66)" />
        <rect x="65" y="0" width="90" height="124"
          rx="3" fill="#786d96"
          transform="rotate(8 110 62)" />
        <rect x="36" y="9" width="90" height="124"
          rx="3" fill="#6d8795" />
        <text x="81" y="48" textAnchor="middle"
          fontSize="15" fill="#f5f3ef"><tspan fontWeight="100">SHAPE</tspan><tspan fontWeight="700">it</tspan></text>
        <path d="M51 70 H111 M51 81 H103"
          stroke="#d5dfe3" strokeWidth="3" />
        <text x="86" y="168" textAnchor="middle"
          fill="#d8dfe2" fontSize="18">
          Books
        </text>
      </g>

      <g className={styles.productThree}
        transform="translate(706 48)">
        <rect width="178" height="126"
          rx="7" fill="#b8a58a" />
        <rect x="8" y="8" width="162" height="110"
          rx="4" fill="#ded9ce" />
        <g transform="translate(21 28) scale(.62)">
          <ShapeSet />
        </g>
        <rect x="25" y="77" width="55" height="27"
          rx="3" fill="#8bb56a" opacity=".7" />
        <rect x="98" y="77" width="55" height="27"
          rx="3" fill="#6ba8d3" opacity=".7" />
        <text x="89" y="162" textAnchor="middle"
          fill="#d8dfe2" fontSize="18">
          Physical teaching tools
        </text>
      </g>

      <g className={styles.productFour}
        transform="translate(108 430)">
        <rect width="185" height="112"
          rx="6" fill="#7e8e99" />
        <rect x="7" y="7" width="171" height="98"
          rx="2" fill="#e2e4e0" />
        <g transform="translate(17 25) scale(.69)">
          <ShapeSet />
        </g>
        <path d="M0 112 H185 L203 126 H-18 Z"
          fill="#b2bdc3" />
        <text x="92" y="164" textAnchor="middle"
          fill="#d8dfe2" fontSize="18">
          Digital classroom assets
        </text>
      </g>

      <g className={styles.productFive}
        transform="translate(433 445)">
        <rect width="134" height="116"
          rx="5" fill="#e2ded4" />
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect x="13" y={17 + row * 24}
              width="12" height="12" rx="2"
              fill="#8bb56a" />
            <path
              d={`M15 ${23 + row * 24} l3 3 l5 -7`}
              stroke="#fff" strokeWidth="1.5"
              fill="none" />
            <rect x="34" y={20 + row * 24}
              width="83" height="5"
              rx="2" fill="#8e9ca4" />
          </g>
        ))}
        <text x="67" y="150" textAnchor="middle"
          fill="#d8dfe2" fontSize="18">
          Teacher resources
        </text>
      </g>

      <g className={styles.productSix}
        transform="translate(717 427)">
        <rect width="156" height="121"
          rx="9" fill="#a1afb8" />
        <rect x="7" y="7" width="142" height="107"
          rx="5" fill="#222c39" />
        <rect x="17" y="17" width="122" height="15"
          rx="3" fill="#786d96" />
        <g transform="translate(18 47) scale(.55)">
          <ShapeSet />
        </g>
        <rect x="20" y="79" width="55" height="20"
          rx="3" fill="#6ba8d3" />
        <rect x="83" y="79" width="53" height="20"
          rx="3" fill="#8bb56a" />
        <text x="78" y="164" textAnchor="middle"
          fill="#d8dfe2" fontSize="18">
          Application prototypes
        </text>
      </g>
    </svg>
  );
}

function EvidenceCollection() {
  const sources = [
    {
      title: "Classroom observations",
      detail: "Comprehension and independent expression",
    },
    {
      title: "Teacher feedback",
      detail: "Delivery and practical difficulties",
    },
    {
      title: "School performance records",
      detail: "Existing measures of progress and engagement",
    },
  ];

  return (
    <div className={styles.evidenceCollection}>
      <div className={styles.evidenceSources}>
        {sources.map((source, index) => (
          <div
            className={styles.evidenceSource}
            key={source.title}
          >
            <svg viewBox="0 0 180 150" aria-hidden="true">
              <rect
                x="42" y="14" width="105" height="124"
                rx="4" fill="#586b78"
              />
              <rect
                x="32" y="6" width="105" height="124"
                rx="4" fill="#ddd9cf"
              />

              {Array.from({ length: 5 }, (_, row) => (
                <g key={row}>
                  <rect
                    x="45" y={25 + row * 18}
                    width="9" height="9" rx="2"
                    fill={["#8bb56a", "#6ba8d3", "#a28ac5"][index]}
                  />
                  <rect
                    x="62" y={28 + row * 18}
                    width={row % 2 === 0 ? 58 : 44}
                    height="3" rx="1"
                    fill="#8e9da4"
                  />
                </g>
              ))}
            </svg>

            <strong>{source.title}</strong>
            <p>{source.detail}</p>
          </div>
        ))}
      </div>

      <div className={styles.evidenceLines}
        aria-hidden="true">
        <svg viewBox="0 0 900 100"
          preserveAspectRatio="none">
          <path
            d="M150 0 V35 H450 V100
               M450 0 V100
               M750 0 V35 H450"
            fill="none"
            stroke="#91a6b2"
            strokeWidth="1.5"
            strokeDasharray="5 6"
          />
        </svg>
      </div>

      <div className={styles.evidenceOutcome}>
        <span>Development</span>
        <strong>Refining the methodology and materials</strong>
      </div>
    </div>
  );
}

export default function BusinessStory() {
  return <div className={styles.story}>
    <section className={styles.scene}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>Methodology</span>
        <h2>From concept to classroom.</h2>
        <p>I worked with school managers and educators, testing the methodology with struggling and high-performing students.</p>
      </div>
      <StickyScene sceneId="shapeit-classroom-validation" duration={3400}><TestingEnvironment /></StickyScene>
      <div className={styles.copy}><p>Classroom observations, teacher feedback and existing performance data informed further development.</p></div>
      <div style={{ width: "100%", margin: "40px auto", ["--scene-progress" as string]: 1 }}><EvidenceCollection /></div>
    </section>
    <section className={styles.scene}>
      <div className={styles.copy}><span className={styles.eyebrow}>Development</span><h2>From cardboard to digital.</h2><p>I developed physical teaching tools, books and digital resources, including an application prototype in 2018.</p></div>
      <StickyScene sceneId="shapeit-product-ecosystem" duration={3600}><ProductEcosystem /></StickyScene>
      <div className={styles.closing}>
        <p>
          What began with a few cardboard shapes evolved
          into a teaching methodology, supported by
          physical and digital learning materials.
        </p>
      </div>
    </section>
  </div>;
}
