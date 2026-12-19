import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import styles from "./DiscoveryStory.module.css";

function Person({
  x,
  y,
  scale = 1,
  clothing = "#8193a1",
}: {
  x: number;
  y: number;
  scale?: number;
  clothing?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="81" rx="27" ry="7" fill="#101519" opacity=".45" />
      <path
        d="M-12 40 L-13 76 M12 40 L13 76"
        stroke="#343d46"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <rect
        x="-23" y="-5" width="46" height="54"
        rx="15" fill={clothing}
      />
      <circle cy="-23" r="19" fill="#c7a68d" />
      <path
        d="M-19 -23 Q-23 -48 0 -45 Q23 -45 19 -23
           Q0 -39 -19 -23"
        fill="#292b30"
      />
    </g>
  );
}

function Auditorium() {
  return (
    <svg
      viewBox="0 0 900 470"
      className={styles.illustration}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shapeit-stage-light" x2="0" y2="1">
          <stop stopColor="#f2d6a4" stopOpacity=".02" />
          <stop offset="1" stopColor="#f2d6a4" stopOpacity=".24" />
        </linearGradient>
      </defs>

      <ellipse
        cx="450" cy="400" rx="380" ry="48"
        fill="#101519"
      />

      <g className={styles.stage}>
        <path
          d="M130 320 L770 320 L850 380 L50 380 Z"
          fill="#625448"
        />
        <path
          d="M50 380 H850 V402 H50 Z"
          fill="#3f3935"
        />
        <rect
          x="155" y="55" width="590" height="265"
          rx="5" fill="#29343d"
        />
        <path
          d="M155 55 H275 L235 320 H155 Z
             M745 55 H625 L665 320 H745 Z"
          fill="#73575c"
        />
        <path
          d="M420 55 H480 L600 350 H300 Z"
          fill="url(#shapeit-stage-light)"
        />

        <Person
          x={450} y={231}
          scale={1.05}
          clothing="#aebcc4"
        />

        <path
          d="M395 250 H505 L492 355 H408 Z"
          fill="#786654"
        />
        <path
          d="M385 241 H515 V257 H385 Z"
          fill="#a28b70"
        />
        <path
          d="M465 240 V210 L482 200"
          stroke="#22282d"
          strokeWidth="5"
          fill="none"
        />
        <circle cx="483" cy="200" r="5" fill="#b3bdc3" />

        <g
          className={styles.manuscript}
          transform="translate(548 116) rotate(7)"
        >
          <rect width="114" height="146" rx="3" fill="#e9e4d9" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x="13" y={20 + i * 12}
              width={i % 3 === 0 ? 60 : 88}
              height="3"
              rx="1"
              fill="#8e9699"
            />
          ))}
        </g>
      </g>

      <g className={styles.audience}>
        {[140, 245, 350, 455, 560, 665, 770].map((x, i) => (
          <g key={x} transform={`translate(${x} ${410 - i % 2 * 9})`}>
            <rect
              x="-31" y="-8" width="62" height="47"
              rx="12" fill="#303b44"
            />
            <circle cy="-18" r="17" fill="#b79c89" />
            <path
              d="M-17 -19 Q-17 -41 0 -38 Q17 -38 17 -19 Z"
              fill={i % 3 === 0 ? "#62564b" : "#303036"}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Encounter() {
  return (
    <svg
      viewBox="0 0 900 380"
      className={styles.illustration}
      aria-hidden="true"
    >
      <ellipse
        cx="450" cy="325" rx="320" ry="36"
        fill="#101519"
      />

      <Person x={290} y={210} scale={1.65} clothing="#788c80" />
      <Person x={620} y={248} scale={1.05} clothing="#aebcc4" />

      <g className={styles.questionBubble}>
        <rect
          x="90" y="50" width="350" height="74"
          rx="24" fill="#e7e3da"
        />
        <path d="M280 120 L305 148 L320 120" fill="#e7e3da" />
        <text
          x="265" y="96"
          textAnchor="middle"
          fontSize="23"
          fill="#29343d"
        >
          What&apos;s your name?
        </text>
      </g>

      <g className={styles.answerBubble}>
        <rect
          x="485" y="92" width="330" height="84"
          rx="24" fill="#35414b"
          stroke="#64727c"
        />
        <path d="M600 174 L620 202 L640 174" fill="#35414b" />
        <text
          x="650" y="142"
          textAnchor="middle"
          fontSize="22"
          fill="#e7e3da"
        >
          Uh… I… my name is…
        </text>
      </g>
    </svg>
  );
}

function Man() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <Person
        x={120}
        y={82}
        scale={1.05}
        clothing="#788c80"
      />
    </svg>
  );
}

function Apple() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <ellipse
        cx="120" cy="158" rx="49" ry="8"
        fill="#101519"
      />
      <path
        d="M120 53
           C77 25 46 61 59 108
           C68 144 90 157 120 144
           C150 157 172 144 181 108
           C194 61 163 25 120 53 Z"
        fill="#c96b65"
      />
      <path
        d="M120 55 Q116 35 126 20"
        fill="none"
        stroke="#79634e"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M125 35 Q145 5 172 23
           Q150 45 125 35 Z"
        fill="#8bb56a"
      />
      <path
        d="M77 73 Q86 57 102 61"
        fill="none"
        stroke="#e6a09a"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Vocabulary() {
  return (
    <div className={styles.vocabulary}>
      <div className={styles.word}>
        <Man />
        <span>man</span>
      </div>

      <div className={styles.word}>
        <svg viewBox="0 0 240 140" aria-hidden="true">
          <circle
            cx="120" cy="70" r="48"
            fill="none" stroke="#a9b0b5" strokeWidth="3"
          />
          <circle
            cx="120" cy="70" r="36"
            fill="#a9b0b5" opacity=".1"
          />
          <path
            d="M53 22 V65 Q53 77 65 77 V118
               M65 22 V63 M77 22 V65 Q77 77 65 77
               M182 22 Q164 45 164 72 H182 V118 Z"
            stroke="#a9b0b5"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <span>eat</span>
      </div>

      <div className={styles.word}>
        <Apple />
        <span>apple</span>
      </div>
    </div>
  );
}

type Role = "subject" | "action" | "state" | "object" | "place" | "time" | "condition";

function Shape({ role }: { role: Role }) {
  const colors: Record<Role, string> = {
    subject: "#8bb56a", action: "#d96c69", state: "#eac56a",
    object: "#6ba8d3", place: "#a28ac5", time: "#a9b0b5", condition: "#e9a34f",
  };
  return <g fill={colors[role]}>
    {role === "subject" && <polygon points="0,-28 30,25 -30,25" />}
    {(role === "action" || role === "state") && <polygon points="0,-30 9,-10 31,-9 15,6 19,29 0,17 -19,29 -15,6 -31,-9 -9,-10" />}
    {role === "object" && <circle r="28" />}
    {role === "place" && <polygon points="0,-30 30,0 0,30 -30,0" />}
    {role === "time" && <rect x="-26" y="-26" width="52" height="52" rx="2" />}
    {role === "condition" && <polygon points="-12,-28 12,-28 28,-12 28,12 12,28 -12,28 -28,12 -28,-12" />}
  </g>;
}

function Unit({ role, text, x, y, ghost = false }: { role: Role; text: string; x: number; y: number; ghost?: boolean }) {
  return <g transform={`translate(${x} ${y})`}>
    <g opacity={ghost ? .16 : 1}><Shape role={role} /></g>
    <text y="53" textAnchor="middle" fill="#f5f3ef" fontSize="19">{text}</text>
  </g>;
}

const examples = [
  { label: "Choose the components", words: ["I", "ate", "an apple", "", ""], state: false },
  { label: "Add detail", words: ["I", "ate", "an apple", "at home", "yesterday"], state: false },
  { label: "Change the context", words: ["I", "am", "happy", "", ""], state: true },
  { label: "Expand a component", words: ["I", "am", "particularly happy", "", ""], state: true },
  { label: "Choose a different slot", words: ["I", "am", "", "here", ""], state: true },
];

function SentenceGrowth() {
  const progress = "var(--scene-progress, 1)";
  return <div style={{ width: "min(100%, 900px)", margin: "auto" }}>
    <svg viewBox="0 0 760 340" width="100%" role="img" aria-label="Sentence components can be selected, expanded, and nested. The gold star represents the verb be.">
      {examples.map((example, i) => {
        const enter = i === 0 ? "1" : `clamp(0, calc((${progress} - ${i / 6 - .025}) * 40), 1)`;
        const leave = `clamp(0, calc((${(i + 1) / 6 + .025} - ${progress}) * 40), 1)`;
        const roles: Role[] = ["subject", example.state ? "state" : "action", "object", "place", "time"];
        return <g key={example.label} style={{ opacity: `min(${enter}, ${leave})` }}>
          <text x="380" y="65" textAnchor="middle" fill="#eac5a1" fontSize="24">{example.label}</text>
          {roles.map((role, j) => <Unit key={role} role={role} text={example.words[j]} x={76 + j * 152} y={160} ghost={!example.words[j]} />)}
        </g>;
      })}
      <g style={{ opacity: `clamp(0, calc((${progress} - .81) * 40), 1)` }}>
        <text x="380" y="28" textAnchor="middle" fill="#eac5a1" fontSize="23">A pattern within a pattern</text>
        <rect x="16" y="48" width="728" height="134" rx="20" fill="none" stroke="#e9a34f" strokeOpacity=".6" />
        <Unit role="condition" text="Although" x={75} y={100} />
        <Unit role="subject" text="I" x={225} y={100} />
        <Unit role="state" text="was not" x={375} y={100} />
        <Unit role="object" text="particularly hungry" x={590} y={100} />
        <Unit role="subject" text="I" x={225} y={255} />
        <Unit role="action" text="ate" x={375} y={255} />
        <Unit role="object" text="an apple" x={590} y={255} />
      </g>
    </svg>
    <p style={{ textAlign: "center", color: "#b4bec4", fontSize: "clamp(14px, 2cqw, 20px)" }}>Choose components. Change context. Build within components.</p>
  </div>;
}

function Rearrange() {
  const progress = "var(--scene-progress, 1)";
  return <svg viewBox="0 0 760 260" width="100%" role="img" aria-label="I ate an apple yesterday becomes Yesterday I ate an apple by moving only the time component.">
    <g style={{ transform: `translateX(calc(${progress} * 180px))` }}>
      <Unit role="subject" text="I" x={90} y={145} />
      <Unit role="action" text="ate" x={270} y={145} />
      <Unit role="object" text="an apple" x={450} y={145} />
    </g>
    <g style={{ transform: `translate(calc(${progress} * -540px), calc(-90px * min(${progress}, calc(1 - ${progress})) * 2))` }}>
      <Unit role="time" text="yesterday" x={630} y={145} />
    </g>
  </svg>;
}

export default function DiscoveryStory() {
  return <div className={styles.story}>
    <section className={styles.scene}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>Educational consultancy</span>
        <h2>An unexpected encounter.</h2>
        <p>I watched a twelve-year-old girl deliver a remarkably sophisticated English speech.</p>
      </div>
      <StickyScene sceneId="shapeit-speech" duration={2200}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", alignItems: "center", gap: 20, width: "100%" }}>
          <div><Auditorium /></div>
          <div><p style={{ textAlign: "center" }}>Afterwards, I asked her name.</p><Encounter /></div>
        </div>
      </StickyScene>
      <div className={styles.copy}><p>She had memorised a TED Talk for a speech competition.</p></div>
      <div className={styles.contrast}><p>Learning what to say.</p><p>Learning how to express a thought.</p></div>
    </section>
    <section className={styles.scene}>
      <div className={styles.copy}><h2>Thinking in sentence components.</h2><p>Rather than introducing more vocabulary, I wanted students to explore what they could do with the words they already knew.</p></div>
      <Vocabulary />
      <div className={styles.examples} style={{ marginBottom: 0 }}><p>The man eats.</p><p>The man eats an apple.</p><p>An apple eats the man?</p><span>Same vocabulary. Different meaning.</span></div>
    </section>
    <section className={styles.scene}>
      <div className={styles.copy}><h2>One pattern. Multiple possibilities.</h2><p>I assigned shapes to sentence components, giving students a visual structure to explore.</p></div>
      <StickyScene sceneId="shapeit-sentence-growth" duration={12000}><SentenceGrowth /></StickyScene>
    </section>
    <section className={styles.scene}>
      <div className={styles.copy}><h2>But language doesn&apos;t always follow that order.</h2><p>A question educators often raised.</p></div>
      <StickyScene sceneId="shapeit-rearrange" duration={3200}><Rearrange /></StickyScene>
      <p className={styles.statement}>The objective was not to memorise every possible variation, but to understand how to create them.</p>
    </section>
  </div>;
}
