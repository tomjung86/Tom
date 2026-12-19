import Link from "next/link";

import styles from "./ChapterNavigation.module.css";

interface ChapterFinaleProps {
  title?: string;
  number: number;
  previousTitle?: string;
  onContinue?: () => void;
  onBack?: () => void;
}

export default function ChapterFinale({
  title,
  number,
  previousTitle,
  onContinue,
  onBack,
}: ChapterFinaleProps) {
  return (
    <section
      className={styles.finale}
      aria-label="Chapter navigation"
      data-chapter-finale
    >
      <span className={styles.divider} aria-hidden="true" />

      {title && onContinue ? (
        <button
          type="button"
          className={styles.portal}
          onClick={onContinue}
          aria-label={`Continue to ${title}`}
        >
          <span className={styles.eyebrow}>
            Up next · {String(number).padStart(2, "0")}
          </span>

          <span className={styles.title}>{title}</span>

          <span className={styles.circle} aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </span>

          <span className={styles.caption}>
            Continue the journey
          </span>
        </button>
      ) : (
        <Link href="/" className={styles.portal}>
          <span className={styles.eyebrow}>
            The journey continues
          </span>

          <span className={styles.title}>
            Back to the beginning.
          </span>

          <span className={styles.circle} aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10l9-7 9 7v11H3z" />
              <path d="M9 21v-7h6v7" />
            </svg>
          </span>

          <span className={styles.caption}>Return home</span>
        </Link>
      )}

      <div className={styles.finaleSecondary}>
        {previousTitle && onBack ? (
          <button
            type="button"
            className={styles.secondary}
            onClick={onBack}
            aria-label={`Previous chapter: ${previousTitle}`}
          >
            <span aria-hidden="true">‹</span>
            {previousTitle}
          </button>
        ) : (
          <Link href="/" className={styles.secondary}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 10l9-7 9 7v11H3z" />
              <path d="M9 21v-7h6v7" />
            </svg>
            Home
          </Link>
        )}
      </div>
    </section>
  );
}
