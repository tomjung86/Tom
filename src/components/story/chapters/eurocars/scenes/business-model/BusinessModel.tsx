import type { CSSProperties } from "react";

import ScrollMotion from "@/components/story/storytelling/motion/ScrollMotion";
import StickyScene from "@/components/story/storytelling/canvas/StickyScene";
import { eurocarsContent } from "@/content/story/eurocars/content";

import styles from "./BusinessModel.module.css";

function OperatingFlow({
  title,
  steps,
  demandLed = false,
}: {
  title: string;
  steps: readonly string[];
  demandLed?: boolean;
}) {
  return (
    <div
      className={[
        styles.flow,
        demandLed ? styles.demandLed : styles.conventional,
      ].join(" ")}
    >
      <h3>{title}</h3>

      <ol>
        {steps.map((step, index) => (
          <li
            key={step}
            style={{ "--step": index } as CSSProperties}
          >
            <span className={styles.node} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function BusinessModel() {
  const content = eurocarsContent.businessModel;

  return (
    <section className={styles.scene}>
      <ScrollMotion className={styles.heading} effect="rise">
        <h2>{content.heading}</h2>
        <p>{content.description}</p>
      </ScrollMotion>

      <StickyScene sceneId="operating-model" duration={3200}>
        <div className={styles.composition}>
          <div className={styles.comparison}>
            <OperatingFlow
              title="Conventional dealership"
              steps={content.conventional}
            />

            <OperatingFlow
              title="EUROCARS"
              steps={content.eurocars}
              demandLed
            />
          </div>

          <p className={styles.outcome}>
            {content.outcome}
          </p>
        </div>
      </StickyScene>
    </section>
  );
}
