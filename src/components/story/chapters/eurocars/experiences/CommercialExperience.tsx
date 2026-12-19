"use client";

import { useState } from "react";

import ExperienceOverlay from
  "@/components/story/storytelling/commercial/ExperienceOverlay";

import TransactionExplorer from "./transaction/TransactionExplorer";
import styles from "./CommercialExperience.module.css";

export default function CommercialExperience() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.portal}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <span className={styles.circle} aria-hidden="true">
          ↗︎
        </span>

        <span className={styles.label}>
          <strong>Explore the commercial model</strong>
          <span>Transaction economics · Interactive</span>
        </span>
      </button>

      {open && (
        <ExperienceOverlay
          title="EUROCARS / Commercial model"
          onClose={() => setOpen(false)}
        >
          <TransactionExplorer />
        </ExperienceOverlay>
      )}
    </>
  );
}
