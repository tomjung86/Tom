import Link from "next/link";
import styles from "./StoryMode.module.css";

export default function StoryMode() {
  return (
    <main className={styles.container}>
      <Link href="/" className={styles.back}>
        ← Back to home
      </Link>

      <div className={styles.introduction}>
        <span className={styles.label}>
          Story mode
        </span>

        <h1>2006</h1>
      </div>
    </main>
  );
}
