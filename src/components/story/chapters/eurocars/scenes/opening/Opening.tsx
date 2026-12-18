import ScrollInvitation from "@/components/story/storytelling/canvas/ScrollInvitation";
import { eurocarsContent } from "@/content/story/eurocars/content";

import SupercarCollection from "../../illustrations/SupercarCollection";
import styles from "./Opening.module.css";

export default function Opening() {
  const content = eurocarsContent.opening;

  return (
    <section className={styles.scene}>
      <div className={styles.illustration}>
        <SupercarCollection />
      </div>

      <div className={styles.identity}>
        <p className={styles.region}>{content.region}</p>
        <h1>{content.title}</h1>
        <p className={styles.description}>{content.description}</p>
      </div>

      <div className={styles.invitation}>
        <ScrollInvitation targetId="eurocars-discovery" />
      </div>
    </section>
  );
}
