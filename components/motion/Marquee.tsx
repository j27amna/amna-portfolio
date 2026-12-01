import { site } from "@/lib/site";
import styles from "./Marquee.module.scss";

/** Decorative keyword band, pure CSS. The real keyword text lives in the footer. */
export default function Marquee() {
  const items = site.keywords.split(", ");
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((k) => (
          <ul key={k} className={styles.set}>
            {items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
