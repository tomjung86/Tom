import StoryCanvas from "../../storytelling/canvas/StoryCanvas";
import StickyScene from "../../storytelling/canvas/StickyScene";
import ScrollInvitation from "../../storytelling/canvas/ScrollInvitation";
import styles from "./Dsmile.module.css";

function Product({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="112" rx="112" ry="15" fill="#000" opacity=".2" />

      <path d="M-94 -100 L60 -100 L94 -78 L94 98 L-94 98Z"
        fill="#b5d0ce" />
      <path d="M60 -100 L94 -78 L94 98 L60 76Z"
        fill="#6b9290" />
      <rect x="-94" y="-100" width="154" height="198"
        rx="3" fill="#e4eeeb" />

      <text x="-17" y="-28" textAnchor="middle"
        fontSize="27" fontWeight="500" fill="#284f50">
        Dsmile
      </text>
      <path d="M-48 -12 Q-17 13 14 -12"
        stroke="#6b9290" strokeWidth="2"
        fill="none" strokeLinecap="round" />

      <text x="-17" y="53" textAnchor="middle"
        fontSize="9" letterSpacing="2" fill="#527573">
        ORAL CARE
      </text>

      <rect x="107" y="-70" width="13" height="160"
        rx="6" fill="#9dbbb8" />
      <rect x="105" y="-94" width="17" height="38"
        rx="6" fill="#d9e5e1" />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i}
          d={`M122 ${-90 + i * 5} h9`}
          stroke="#d9e5e1" strokeWidth="2" />
      ))}
    </g>
  );
}

function Arrival() {
  return (
    <svg viewBox="0 0 800 320" className={styles.art}
      aria-hidden="true">
      <ellipse cx="400" cy="272" rx="290" ry="28"
        fill="#000" opacity=".15" />

      <g fill="#47666c">
        <rect x="190" y="115" width="58" height="145" />
        <rect x="256" y="72" width="48" height="188" />
        <rect x="313" y="133" width="65" height="127" />
        <rect x="390" y="39" width="55" height="221" />
        <rect x="454" y="96" width="64" height="164" />
        <rect x="528" y="147" width="48" height="113" />
      </g>

      <g fill="#a7c5c1" opacity=".55">
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 3 }, (_, col) => (
            <rect key={`${row}-${col}`}
              x={399 + col * 13} y={58 + row * 23}
              width="6" height="10" rx="1" />
          ))
        )}
      </g>

      <path d="M90 264 Q400 248 710 264"
        stroke="#8eaeaa" strokeWidth="2" fill="none" />

      <g className={styles.arrivalPlane}>
        <path d="M112 65 L172 78 L191 64 L201 66
          L189 82 L211 91 L205 96 L176 88
          L151 108 L141 105 L155 85 L112 73Z"
          fill="#d8e5e1" />
      </g>
    </svg>
  );
}

function Production() {
  const stations = [
    { x: 105, label: "Research & development", kind: "lab" },
    { x: 300, label: "Manufacturing", kind: "factory" },
    { x: 495, label: "Assembly", kind: "assembly" },
    { x: 690, label: "Logistics", kind: "logistics" },
  ];

  return (
    <svg viewBox="0 0 800 410" className={styles.art}
      role="img"
      aria-label="Research, manufacturing, assembly and logistics supporting a finished oral care product">

      <path d="M105 200 H690"
        stroke="#83aaa6" strokeWidth="2"
        strokeDasharray="5 8" opacity=".5" />

      {stations.map((station, i) => (
        <g key={station.kind}
          transform={`translate(${station.x} 120)`}>
          <g className={styles.station}
            style={{ "--delay": i * 0.14 } as React.CSSProperties}>

            <rect x="-77" y="-62" width="154" height="142"
              rx="12" fill="#213438" stroke="#577674" />

            {station.kind === "lab" && (
              <g>
                <path d="M-32 -36 H-8 M-26 -36 V-5
                  L-48 37 Q-50 48 -37 48 H3
                  Q16 48 12 37 L-10 -5 V-36"
                  fill="#7ea7a3" stroke="#d5e4df"
                  strokeWidth="2" />
                <rect x="24" y="-15" width="21" height="63"
                  rx="5" fill="#b4d0ca" />
                <path d="M-43 29 H7"
                  stroke="#dce9e4" strokeWidth="2" />
              </g>
            )}

            {station.kind === "factory" && (
              <g>
                <rect x="-49" y="-30" width="98" height="80"
                  rx="5" fill="#799b99" />
                <rect x="-32" y="-17" width="64" height="31"
                  rx="3" fill="#253e42" />
                <circle cx="22" cy="-1" r="5" fill="#a9d7b4" />
                <path d="M-18 14 V32 H18 V14"
                  stroke="#dce8e4" strokeWidth="5" fill="none" />
              </g>
            )}

            {station.kind === "assembly" && (
              <g>
                <rect x="-57" y="25" width="114" height="16"
                  rx="4" fill="#779a97" />
                <path d="M-43 41 V57 M43 41 V57"
                  stroke="#9ab9b5" strokeWidth="5" />
                {[-34, 0, 34].map(x => (
                  <g key={x}>
                    <rect x={x - 12} y="-3"
                      width="24" height="28" rx="2"
                      fill="#d5e4df" />
                    <path d={`M${x - 12} 4 h24`}
                      stroke="#9bb8b4" />
                  </g>
                ))}
              </g>
            )}

            {station.kind === "logistics" && (
              <g>
                <rect x="-52" y="-20" width="66" height="53"
                  rx="4" fill="#aac5c0" />
                <path d="M14 -5 H35 L52 15 V33 H14Z"
                  fill="#779e99" />
                <path d="M23 0 H32 L43 14 H23Z"
                  fill="#263f43" />
                <circle cx="-30" cy="35" r="12" fill="#152326" />
                <circle cx="34" cy="35" r="12" fill="#152326" />
                <circle cx="-30" cy="35" r="5" fill="#a5c1bd" />
                <circle cx="34" cy="35" r="5" fill="#a5c1bd" />
              </g>
            )}
          </g>

          <text x="0" y="109" textAnchor="middle"
            fill="#d0dfdc" fontSize="13">
            {station.label}
          </text>
        </g>
      ))}

      <g className={styles.finishedProduct}>
        <Product x={400} y={326} scale={0.56} />
      </g>

      <path d="M400 244 V258"
        stroke="#9bbfba" strokeWidth="2" />
    </svg>
  );
}

function Ecosystem() {
  const nodes = [
    { x: 150, y: 125, title: "Clinical teams", detail: "Professional guidance" },
    { x: 650, y: 125, title: "Patients", detail: "Daily oral care" },
    { x: 150, y: 345, title: "Service programmes", detail: "Structured support" },
    { x: 650, y: 345, title: "Health insurers", detail: "Preventative care" },
  ];

  return (
    <svg viewBox="0 0 800 470" className={styles.art}
      role="img"
      aria-label="An oral healthcare system connecting clinical teams, patients, service programmes and insurers">

      <circle cx="400" cy="235" r="160"
        stroke="#739c98" strokeWidth="1"
        strokeDasharray="3 9" fill="none" opacity=".4" />

      {nodes.map((node, i) => (
        <g key={node.title}
          className={styles.networkNode}
          style={{ "--delay": i * 0.15 } as React.CSSProperties}>

          <path d={`M400 235 L${node.x} ${node.y}`}
            stroke="#83b0aa" strokeWidth="1.5"
            strokeDasharray="5 6" opacity=".65" />

          <rect x={node.x - 108} y={node.y - 42}
            width="216" height="84" rx="12"
            fill="#203438" stroke="#658985" />

          <text x={node.x} y={node.y - 4}
            textAnchor="middle" fill="#e1ebe7"
            fontSize="17" fontWeight="500">
            {node.title}
          </text>

          <text x={node.x} y={node.y + 18}
            textAnchor="middle" fill="#a3bfba" fontSize="12">
            {node.detail}
          </text>
        </g>
      ))}

      <circle cx="400" cy="235" r="103"
        fill="#263f42" stroke="#91b8b1" />

      <Product x={400} y={230} scale={0.65} />
    </svg>
  );
}

export default function Dsmile() {
  return (
    <StoryCanvas>
      <div className={styles.chapter}>

        <section className={styles.opening}>
          <svg viewBox="0 0 400 300"
            className={styles.heroProduct} aria-hidden="true">
            <Product x={190} y={145} scale={1.1} />
          </svg>

          <span className={styles.eyebrow}>Australia</span>
          <h1>Dsmile</h1>
          <p>Building more than a product.</p>

          <ScrollInvitation targetId="dsmile-arrival" />
        </section>

        <section id="dsmile-arrival" className={styles.scene}>
          <StickyScene duration={2600}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>Christmas 2018</span>
              <h2>A new continent.</h2>
            </div>

            <Arrival />

            <div className={styles.copy}>
              <p>
                After moving to Australia, I spent time settling
                in, exploring opportunities and becoming familiar
                with a new business environment.
              </p>
              <p>
                I eventually joined a manufacturer of professional
                dental supplies. When COVID hit, business priorities
                changed.
              </p>
            </div>
          </StickyScene>
        </section>

        <section className={styles.editorial}>
          <span className={styles.eyebrow}>A new opportunity</span>
          <h2>A founder with a vision.</h2>
          <p>
            It was during this period that I met a dentist
            with a vision for a consumer oral healthcare brand.
          </p>
          <p>
            I joined Dsmile to help turn that vision into
            something tangible.
          </p>
        </section>

        <section className={styles.scene}>
          <StickyScene duration={4500}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>01 / Execution</span>
              <h2>From vision to product.</h2>
              <p>
                I led product development and the operational
                infrastructure required to bring it to market.
              </p>
            </div>

            <Production />

            <div className={styles.copy}>
              <p>
                Research, manufacturing, assembly and logistics
                needed to work together as one system.
              </p>
            </div>
          </StickyScene>
        </section>

        <section className={styles.editorial}>
          <span className={styles.eyebrow}>The commercial question</span>
          <h2>Where could we create greater value?</h2>
          <p>
            Rather than competing solely in the consumer oral
            care market, we began exploring the commercial
            potential of preventative dental care.
          </p>
          <p>
            Better daily habits could benefit patients and
            clinicians, while potentially reducing preventable
            treatment costs for health insurers.
          </p>
        </section>

        <section className={styles.scene}>
          <StickyScene duration={4800}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>02 / Commercial strategy</span>
              <h2>From product to system.</h2>
            </div>

            <Ecosystem />

            <div className={styles.copy}>
              <p>
                Through commercial modelling, clinical engagement
                and structured service packages, we developed a
                broader preventative oral healthcare proposition.
              </p>
              <p>
                I coordinated the operational and clinical teams
                required to deliver it.
              </p>
            </div>
          </StickyScene>
        </section>

        <section className={styles.closing}>
          <span className={styles.eyebrow}>Commercial validation</span>

          <div className={styles.milestones}>
            <h2>Brand established.</h2>
            <h2>Enterprise contracts secured.</h2>
            <h2>Ready for national and international expansion.</h2>
          </div>

          <p className={styles.finalStatement}>
            It was time to explore new opportunities.
          </p>
        </section>

      </div>
    </StoryCanvas>
  );
}
