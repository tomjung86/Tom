import styles from "./ChapterNavigation.module.css";

interface ChapterFinaleProps {
  title: string;
  number: number;
  onContinue: () => void;
}

export default function ChapterFinale({
  title,
  number,
  onContinue,
}: ChapterFinaleProps) {
  return (
    <section
      className={styles.finale}
      aria-label="Continue the journey"
    >
      <span className={styles.divider} aria-hidden="true" />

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
    </section>
  );
}
