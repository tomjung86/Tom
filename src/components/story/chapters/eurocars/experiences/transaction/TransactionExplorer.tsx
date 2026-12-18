"use client";

import { useState } from "react";

import {
  calculateTransaction,
} from "@/lib/commercial/transaction";

import {
  originalTransaction,
  transactionComponents,
} from "@/content/story/eurocars/transaction";

import styles from "./TransactionExplorer.module.css";

type ComponentKey = keyof typeof transactionComponents;

const costKeys = [
  "acquisition",
  "freight",
  "importCosts",
] as const;

const componentKeys = [
  "revenue",
  ...costKeys,
  "contribution",
] as const;

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export default function TransactionExplorer() {
  const transaction = originalTransaction;

  const [selected, setSelected] =
    useState<ComponentKey>("acquisition");

  const result = calculateTransaction(transaction);
  const component = transactionComponents[selected];

  const values = {
    ...transaction,
    contribution: result.contribution,
  };

  const scale = Math.max(
    transaction.revenue,
    result.directCosts,
    1
  );

  return (
    <section className={styles.explorer}>
      <div className={styles.introduction}>
        <div>
          <p className={styles.eyebrow}>01 / Transaction economics · 2006–2007</p>
          <h2>Anatomy of a transaction.</h2>
          <p className={styles.subtitle}>
            Bentley Continental GT · Europe to South Korea · Illustrative transaction
          </p>
        </div>


      </div>

      <div className={styles.metrics} aria-live="polite">
        <div>
          <span>Sales revenue</span>
          <strong>{euro.format(transaction.revenue)}</strong>
        </div>

        <div>
          <span>Transaction contribution</span>
          <strong className={
            result.contribution < 0
              ? styles.negative
              : styles.highlight
          }>
            {euro.format(result.contribution)}
          </strong>
        </div>

        <div>
          <span>Contribution margin</span>
          <strong>
            {result.margin === null
              ? "N/A"
              : `${result.margin.toFixed(1)}%`}
          </strong>
        </div>
      </div>

      <div className={styles.visualisation}>
        <p className={styles.invitation}>
          Select a component to explore the commercial reasoning
          behind the transaction.
        </p>
        <div className={styles.barHeader}>
          <span>Sales revenue</span>
          <span>{euro.format(transaction.revenue)}</span>
        </div>

        <div className={styles.track}>
          <button
            type="button"
            className={styles.revenueBar}
            style={{
              width: `${transaction.revenue / scale * 100}%`,
            }}
            onClick={() => setSelected("revenue")}
            aria-label="Explore sales revenue"
            aria-pressed={selected === "revenue"}
          />
        </div>

        <div className={styles.barHeader}>
          <span>Transaction composition</span>
          <span>{euro.format(result.directCosts)} direct costs</span>
        </div>

        <div className={styles.track}>
          {costKeys.map((key) => (
            <button
              type="button"
              key={key}
              className={styles.segment}
              style={{
                width: `${transaction[key] / scale * 100}%`,
                background: transactionComponents[key].color,
              }}
              onClick={() => setSelected(key)}
              aria-label={transactionComponents[key].label}
              aria-pressed={selected === key}
            />
          ))}

          {result.contribution > 0 && (
            <button
              type="button"
              className={styles.segment}
              style={{
                width: `${result.contribution / scale * 100}%`,
                background: transactionComponents.contribution.color,
              }}
              onClick={() => setSelected("contribution")}
              aria-label="Explore transaction contribution"
              aria-pressed={selected === "contribution"}
            />
          )}
        </div>

        {result.contribution < 0 && (
          <p className={styles.negative}>
            Direct costs exceed sales revenue.
          </p>
        )}

        <div className={styles.legend}>
          {componentKeys.map((key) => (
            <button
              key={key}
              type="button"
              className={styles.legendItem}
              aria-pressed={selected === key}
              onClick={() => setSelected(key)}
            >
              <span
                className={styles.swatch}
                style={{
                  background: transactionComponents[key].color,
                }}
              />
              <span>{transactionComponents[key].label}</span>
              <strong>{euro.format(values[key])}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.detail}>
        <div className={styles.parameter}>
          <p className={styles.eyebrow}>Inside the transaction</p>
          <h3>{component.label}</h3>
          <strong className={styles.amount}>
            {euro.format(values[selected])}
          </strong>
          <p>{component.explanation}</p>


        </div>

        <aside className={styles.thinking}>
          <p className={styles.eyebrow}>Commercial thinking</p>
          <p>{component.thinking}</p>
        </aside>
      </div>


    </section>
  );
}
