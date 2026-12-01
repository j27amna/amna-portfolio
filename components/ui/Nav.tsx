import { site } from "@/lib/site";
import HeaderShell from "./HeaderShell";
import styles from "./Nav.module.scss";

export default function Nav() {
  return (
    <HeaderShell className={styles.header}>
      <div className={styles.bar}>
        <a href="#observation" className={styles.name}>
          {site.name}
        </a>
        <nav aria-label="Primary" className={styles.links}>
          {site.resumeUrl ? (
            <a href={site.resumeUrl}>Resume</a>
          ) : (
            site.showAddFlags && <span className={styles.pending}>Resume [ADD]</span>
          )}
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </HeaderShell>
  );
}
