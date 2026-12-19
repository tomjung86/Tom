"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ShapeitExperience.module.css";

type Role = "subject" | "verb" | "object" | "place" | "time";

const roles: {
  id: Role;
  question: string;
  color: string;
}[] = [
  { id: "subject", question: "Who or what?", color: "#8bb56a" },
  { id: "verb", question: "Action", color: "#d96c69" },
  { id: "object", question: "What or who?", color: "#6ba8d3" },
  { id: "place", question: "Where?", color: "#a28ac5" },
  { id: "time", question: "When?", color: "#a9b0b5" },
];

const times = [
  "every day",
  "yesterday",
  "right now",
  "tomorrow",
] as const;

const verbs = {
  eat: ["eats", "ate", "is eating", "will eat"],
  catch: ["catches", "caught", "is catching", "will catch"],
} as const;

function Shape({
  role,
  color,
}: {
  role: Role;
  color: string;
}) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <g fill={color}>
        {role === "subject" && (
          <polygon points="60,10 113,103 7,103" />
        )}
        {role === "verb" && (
          <polygon points="60,5 76,41 116,44 86,71 95,112
            60,91 25,112 34,71 4,44 44,41" />
        )}
        {role === "object" && (
          <circle cx="60" cy="60" r="49" />
        )}
        {role === "place" && (
          <polygon points="60,5 115,60 60,115 5,60" />
        )}
        {role === "time" && (
          <rect x="12" y="12" width="96" height="96" rx="3" />
        )}
      </g>
    </svg>
  );
}

function SentenceBuilder() {
  const [reversed, setReversed] = useState(false);
  const [action, setAction] = useState<keyof typeof verbs>("eat");
  const [time, setTime] = useState(0);
  const [selected, setSelected] = useState<Role>("time");
  const [revision, setRevision] = useState(0);
  const [removed, setRemoved] = useState<Role[]>([]);

  const words: Record<Role, string> = {
    subject: reversed ? "the fish" : "the shark",
    verb: verbs[action][time],
    object: reversed ? "the shark" : "the fish",
    place: "in the ocean",
    time: times[time],
  };

  const visible = roles.filter(
    (role) => !removed.includes(role.id)
  );

  const sentence = visible
    .map((role) => words[role.id])
    .join(" ");

  const complete =
    !removed.includes("subject") &&
    !removed.includes("verb") &&
    (action !== "catch" || !removed.includes("object"));

  function changeTime(index: number) {
    setTime(index);
    setRevision((value) => value + 1);
    setRemoved((items) =>
      items.filter((item) => item !== "time")
    );
  }

  function toggleRole(role: Role) {
    setRemoved((items) =>
      items.includes(role)
        ? items.filter((item) => item !== role)
        : [...items, role]
    );
  }

  function reset() {
    setReversed(false);
    setAction("eat");
    setTime(0);
    setRemoved([]);
    setSelected("time");
  }

  return (
    <div className={styles.builder}>
      <div className={styles.intro}>
        <span className={styles.eyebrow}>
          <span style={{ fontWeight: 100 }}>SHAPE</span><span style={{ fontWeight: 700 }}>it</span> / Interactive
        </span>
        <h2>Making language visible.</h2>
        <p>
          You already know the words.
          Discover what you can do with them.
        </p>
      </div>

      <div className={styles.sentence} aria-live="polite">
        {sentence
          ? sentence.charAt(0).toUpperCase() +
            sentence.slice(1) +
            (complete ? "." : "")
          : "Build your sentence."}
      </div>

      <div className={styles.shapes}>
        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            className={styles.shapeCard}
            data-selected={selected === role.id}
            data-removed={removed.includes(role.id)}
            aria-pressed={selected === role.id}
            onClick={() => setSelected(role.id)}
          >
            <span className={styles.question}>
              {role.question}
            </span>

            <span
              className={styles.symbol}
              key={role.id === "verb" ? revision : role.id}
              data-verb={role.id === "verb"}
            >
              <Shape role={role.id} color={role.color} />
            </span>

            <strong>{words[role.id]}</strong>

            <span className={styles.cardHint}>
              {removed.includes(role.id)
                ? "Removed"
                : "Explore"}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.controls}>
        {(selected === "subject" ||
          selected === "object") && (
          <>
            <h3>Change who does what.</h3>
            <p>
              The structure stays the same.
              The meaning changes.
            </p>
            <button
              type="button"
              onClick={() => setReversed((value) => !value)}
            >
              Swap shark and fish
            </button>
          </>
        )}

        {selected === "verb" && (
          <>
            <h3>The star is special.</h3>
            <p>It changes its mind all the time.</p>
            <div className={styles.options}>
              {(["eat", "catch"] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={action === value}
                  onClick={() => {
                    setAction(value);
                    setRevision((count) => count + 1);
                  }}
                >
                  {value}
                </button>
              ))}
            </div>
          </>
        )}

        {selected === "place" && (
          <>
            <h3>Where does it happen?</h3>
            <p>
              The diamond gives the action a location.
              Imagine it as a little three-dimensional map.
            </p>
          </>
        )}

        {selected === "time" && (
          <>
            <h3>Change the time. Watch the star.</h3>
            <p>
              Choose a different time and see what happens
              to the action.
            </p>
            <div className={styles.options}>
              {times.map((value, index) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={time === index}
                  onClick={() => changeTime(index)}
                >
                  {value}
                </button>
              ))}
            </div>
          </>
        )}

        <div className={styles.secondary}>
          <button
            type="button"
            onClick={() => toggleRole(selected)}
          >
            {removed.includes(selected)
              ? "Restore this shape"
              : "Remove this shape"}
          </button>

          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      <p className={styles.feedback} aria-live="polite">
        {removed.includes("verb")
          ? "Without the star, this sentence loses its action."
          : !complete
            ? "Something is missing from this sentence."
            : "Same shapes. New possibilities."}
      </p>
    </div>
  );
}

export default function ShapeitExperience() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [open]);

  function close() {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <section className={styles.entrance}>
      <p className={styles.optionalLabel}>
        Curious how <span style={{ fontWeight: 100 }}>SHAPE</span><span style={{ fontWeight: 700 }}>it</span> worked?
      </p>

      <button
        ref={trigger}
        type="button"
        className={styles.optionalLink}
        onClick={() => setOpen(true)}
      >
        Try the concept
        <span aria-hidden="true">↗︎</span>
      </button>

      {open && (
        <dialog
          ref={dialog}
          className={styles.dialog}
          aria-label="Try SHAPEit"
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <header className={styles.header}>
            <span><span style={{ fontWeight: 100 }}>SHAPE</span><span style={{ fontWeight: 700 }}>it</span></span>
            <button
              type="button"
              onClick={close}
              aria-label="Close SHAPEit experience"
            >
              Close ×
            </button>
          </header>
          <SentenceBuilder />
        </dialog>
      )}
    </section>
  );
}
