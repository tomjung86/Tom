import { beginningContent } from "@/content/story/beginning/content";
import DutchLandscape from "./DutchLandscape";
import KoreanCityscape from "./KoreanCityscape";
import styles from "./TwoWorlds.module.css";

export default function TwoWorlds() {
  return (
    <div className={styles.worlds}>
      <figure className={styles.netherlands}>
        <DutchLandscape />
        <figcaption>
          {beginningContent.arrival.childhood}
        </figcaption>
      </figure>

      <div className={styles.connection} aria-hidden="true">
        <svg viewBox="0 0 160 80" fill="none">
          <path
            className={styles.routeBase}
            d="M5 65Q80 -25 155 65"
          />
          <path
            className={styles.route}
            d="M5 65Q80 -25 155 65"
            pathLength="1"
          />
          <circle cx="5" cy="65" r="3" fill="#eac5a1" />
          <circle
            className={styles.destination}
            cx="155" cy="65" r="3" fill="#eac5a1"
          />
        </svg>
      </div>

      <figure className={styles.korea}>
        <KoreanCityscape />
        <figcaption>
          {beginningContent.arrival.returnJourney}
        </figcaption>
      </figure>
    </div>
  );
}
