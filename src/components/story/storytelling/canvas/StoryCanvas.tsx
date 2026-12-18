import type { ReactNode } from "react";

import styles from "./StoryCanvas.module.css";

interface StoryCanvasProps {
  children: ReactNode;
}

export default function StoryCanvas({
  children,
}: StoryCanvasProps) {
  return (
    <div className={styles.canvas}>
      {children}
    </div>
  );
}
