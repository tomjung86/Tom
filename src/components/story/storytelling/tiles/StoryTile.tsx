import type { CSSProperties, ReactNode } from "react";

import styles from "./StoryTile.module.css";

interface StoryTileProps {
  children: ReactNode;
  className?: string;
  variant?: "dark" | "paper" | "transparent";
  rotation?: number;
  caption?: string;
}

export default function StoryTile({
  children,
  className,
  variant = "dark",
  rotation = 0,
  caption,
}: StoryTileProps) {
  const style = {
    "--tile-rotation": `${rotation}deg`,
  } as CSSProperties;

  return (
    <figure
      className={[
        styles.tile,
        styles[variant],
        className,
      ].filter(Boolean).join(" ")}
      style={style}
    >
      <div className={styles.content}>
        {children}
      </div>

      {caption && (
        <figcaption className={styles.caption}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
