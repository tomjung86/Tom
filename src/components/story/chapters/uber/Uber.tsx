import StoryCanvas from "../../storytelling/canvas/StoryCanvas";
import StickyScene from "../../storytelling/canvas/StickyScene";
import ScrollInvitation from "../../storytelling/canvas/ScrollInvitation";
import styles from "./Uber.module.css";

function Person({
  x = 0,
  y = 0,
  scale = 1,
  colour = "#b9c0c6",
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="45" rx="24" ry="6"
        fill="#000" opacity=".22" />
      <path d="M-9 17 L-11 43 M9 17 L11 43"
        stroke={colour} strokeWidth="8"
        strokeLinecap="round" />
      <rect x="-17" y="-21" width="34" height="43"
        rx="12" fill={colour} />
      <path d="M-15 -12 L-23 14 M15 -12 L23 14"
        stroke={colour} strokeWidth="6"
        strokeLinecap="round" />
      <circle cx="0" cy="-37" r="12" fill="#d6c5b6" />
      <path d="M-12 -38 Q-13 -54 0 -51
        Q14 -52 12 -38 Q0 -45 -12 -38"
        fill="#53575c" />
    </g>
  );
}

function Exploration() {
  const ideas = [
    { x: 150, y: 100, label: "Consumer needs" },
    { x: 400, y: 62, label: "Technology" },
    { x: 650, y: 100, label: "Business models" },
    { x: 180, y: 290, label: "Perspectives" },
    { x: 620, y: 290, label: "Market opportunities" },
  ];

  return (
    <svg viewBox="0 0 800 400" className={styles.art}
      role="img"
      aria-label="Different ideas and perspectives converging into a clearer commercial direction">

      {ideas.map((idea, i) => (
        <g key={idea.label}
          className={styles.idea}
          style={{ "--delay": i * 0.12 } as React.CSSProperties}>

          <path d={`M${idea.x} ${idea.y} L400 205`}
            stroke="#7b8187" strokeWidth="1.2"
            strokeDasharray="4 7" />

          <circle cx={idea.x} cy={idea.y} r="34"
            fill="#242a30" stroke="#626b74" />

          <circle cx={idea.x} cy={idea.y} r="5"
            fill="#eac5a1" />

          <text x={idea.x} y={idea.y + 54}
            textAnchor="middle" fontSize="14"
            fill="#c6cbd0">
            {idea.label}
          </text>
        </g>
      ))}

      <circle cx="400" cy="205" r="69"
        fill="#1c2227" stroke="#eac5a1"
        strokeWidth="1.5" />

      <Person x={400} y={207} scale={0.85}
        colour="#d0b497" />

      <g className={styles.direction}>
        <path d="M400 275 V334"
          stroke="#eac5a1" strokeWidth="1.5" />
        <path d="M393 326 L400 335 L407 326"
          stroke="#eac5a1" strokeWidth="1.5"
          fill="none" />
        <text x="400" y="362"
          textAnchor="middle" fontSize="17"
          fill="#eac5a1">
          A clearer direction
        </text>
      </g>
    </svg>
  );
}

function Marketplace() {
  const nodes = Array.from({ length: 45 }, (_, i) => ({
    x: 80 + (i % 9) * 80,
    y: 50 + Math.floor(i / 9) * 65,
  }));

  return (
    <svg viewBox="0 0 800 420" className={styles.art}
      role="img"
      aria-label="A large marketplace narrowing its focus to the economics of individual participants">

      <g className={styles.marketNetwork}>
        {nodes.map((node, i) => (
          <g key={i}>
            {i % 9 !== 8 && (
              <path d={`M${node.x} ${node.y} h80`}
                stroke="#555f68" opacity=".4" />
            )}
            {i < 36 && (
              <path d={`M${node.x} ${node.y} v65`}
                stroke="#555f68" opacity=".4" />
            )}
            <circle cx={node.x} cy={node.y}
              r={i === 22 ? 9 : 4}
              fill={i === 22 ? "#eac5a1" : "#8c969f"} />
          </g>
        ))}
      </g>

      <g className={styles.individualFocus}>
        <circle cx="400" cy="180" r="119"
          fill="#171d22" stroke="#eac5a1"
          strokeWidth="1.5" />

        <Person x={353} y={174} scale={1.15}
          colour="#c5a98f" />

        <Person x={447} y={174} scale={1.15}
          colour="#a3b3bf" />

        <text x="353" y="252" fontSize="14"
          fill="#eac5a1" textAnchor="middle">
          Driver
        </text>

        <text x="447" y="252" fontSize="14"
          fill="#d5dce2" textAnchor="middle">
          Rider
        </text>

        <path d="M400 300 V335"
          stroke="#eac5a1" strokeWidth="1.5" />

        <text x="400" y="366" fontSize="20"
          fill="#eac5a1" textAnchor="middle">
          The individual
        </text>
      </g>
    </svg>
  );
}

function CommercialQuestions() {
  const questions = [
    {
      number: "01",
      title: "Product-market fit",
      text: "Does the proposition address a genuine need?",
    },
    {
      number: "02",
      title: "Positioning",
      text: "How does it compare with existing alternatives?",
    },
    {
      number: "03",
      title: "Microeconomics",
      text: "Does participation make commercial sense for the individual?",
    },
    {
      number: "04",
      title: "Bottlenecks",
      text: "What prevents the opportunity from scaling?",
    },
  ];

  return (
    <div className={styles.questions}>
      {questions.map(question => (
        <div key={question.number} className={styles.question}>
          <span>{question.number}</span>
          <h3>{question.title}</h3>
          <p>{question.text}</p>
        </div>
      ))}
    </div>
  );
}

function People() {
  const participants = [
    { label: "Student", colour: "#b2a18b" },
    { label: "Car buyer", colour: "#8397aa" },
    { label: "Learner", colour: "#91ae82" },
    { label: "Patient", colour: "#8fb7b1" },
    { label: "Consumer", colour: "#b5a3c3" },
    { label: "Driver", colour: "#c5a98f" },
    { label: "Rider", colour: "#a3b3bf" },
  ];

  return (
    <svg viewBox="0 0 840 250" className={styles.art}
      role="img"
      aria-label="Students, buyers, learners, patients, consumers, drivers and riders connected by a shared commercial philosophy">

      <path d="M60 163 H780"
        stroke="#eac5a1" strokeWidth="1.2"
        opacity=".5" />

      {participants.map((participant, i) => {
        const x = 60 + i * 120;

        return (
          <g key={participant.label}
            className={styles.participant}
            style={{ "--delay": i * 0.1 } as React.CSSProperties}>

            <Person x={x} y={91} scale={1.15}
              colour={participant.colour} />

            <circle cx={x} cy="163" r="4"
              fill="#eac5a1" />

            <text x={x} y="199"
              textAnchor="middle" fontSize="15"
              fill="#d4d8dc">
              {participant.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Uber() {
  return (
    <StoryCanvas>
      <div className={styles.chapter}>

        <section className={styles.opening}>
          <span className={styles.eyebrow}>
            A new direction
          </span>

          <h1>A different scale.</h1>

          <p>
            Applying entrepreneurial thinking
            within a global technology organisation.
          </p>

          <ScrollInvitation targetId="uber-exploration" />
        </section>

        <section id="uber-exploration" className={styles.scene}>
          <StickyScene duration={4200}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>Antler</span>
              <h2>Exploring new ideas.</h2>

              <p>
                My experience in consumer products had exposed
                me to how difficult it could be for consumers
                to make informed decisions about the products
                they purchased.
              </p>

              <p>
                Exploring potential technology-driven solutions
                led me to Antler, where I joined a selected
                cohort of entrepreneurs from diverse
                professional backgrounds.
              </p>
            </div>

            <Exploration />

            <div className={styles.copy}>
              <p>
                Pitching ideas, challenging assumptions and
                exploring different business models helped
                me refine my own direction.
              </p>
            </div>
          </StickyScene>
        </section>

        <section className={styles.editorial}>
          <span className={styles.eyebrow}>
            The next opportunity
          </span>

          <h2>Entrepreneurial thinking.<br />
            Global infrastructure.</h2>

          <p>
            Having spent years building businesses, I became
            increasingly interested in applying my commercial
            experience within an established global
            technology organisation.
          </p>

          <p>
            Through my growing professional network,
            I was introduced to an opportunity at Uber.
          </p>
        </section>

        <section className={styles.uberIdentity}>
          <h2>Uber</h2>
          <span>Australia &amp; New Zealand</span>
          <p>Premium Fleet Partnerships</p>
        </section>

        <section className={styles.scene}>
          <StickyScene duration={4600}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>
                A global marketplace
              </span>

              <h2>Scale begins at the individual level.</h2>

              <p>
                At Uber, my focus is on developing commercial
                opportunities within an established marketplace.
              </p>
            </div>

            <Marketplace />

            <div className={styles.copy}>
              <p>
                A proposition can look attractive at a market
                level while making little commercial sense
                for the individual participant.
              </p>
            </div>
          </StickyScene>
        </section>

        <section className={styles.scene}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>
              Commercial development
            </span>

            <h2>Understanding what prevents growth.</h2>

            <p>
              My approach begins with understanding the needs,
              constraints and incentives of the people
              participating in the marketplace.
            </p>
          </div>

          <CommercialQuestions />

          <div className={styles.copy}>
            <p>
              Sustainable growth requires a proposition
              that creates value for the individual as
              well as the wider marketplace.
            </p>
          </div>
        </section>

        <section className={styles.scene}>
          <StickyScene duration={4200}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>
                Looking back
              </span>

              <h2>Different industries.<br />
                The same starting point.</h2>

              <p>
                Throughout my career, the industries,
                markets and scale of my work have changed.
              </p>
            </div>

            <People />

            <div className={styles.copy}>
              <p>
                My starting point has remained the same.
                Understanding the individual, identifying
                the barriers and building systems
                that create value.
              </p>
            </div>
          </StickyScene>
        </section>

        <section className={styles.closing}>
          <div className={styles.principles}>
            <h2>Understanding people.</h2>
            <h2>Building systems.</h2>
            <h2>Creating value.</h2>
          </div>

          <p>The journey continues.</p>
        </section>

      </div>
    </StoryCanvas>
  );
}
