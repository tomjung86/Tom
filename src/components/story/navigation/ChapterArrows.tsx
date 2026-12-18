import styles from "./ChapterNavigation.module.css";

interface Chapter {
  id: string;
  title: string;
}

interface ChapterArrowsProps {
  previous?: Chapter;
  next?: Chapter;
  onSelect: (id: string) => void;
}

export default function ChapterArrows({
  previous,
  next,
  onSelect,
}: ChapterArrowsProps) {
  return (
    <nav
      className={styles.arrows}
      aria-label="Sequential chapter navigation"
    >
      {previous && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          aria-label={`Previous chapter: ${previous.title}`}
          title={`Previous: ${previous.title}`}
          onClick={() => onSelect(previous.id)}
        >
          <span aria-hidden="true">‹</span>
        </button>
      )}

      {next && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label={`Next chapter: ${next.title}`}
          title={`Next: ${next.title}`}
          onClick={() => onSelect(next.id)}
        >
          <span aria-hidden="true">›</span>
        </button>
      )}
    </nav>
  );
}
