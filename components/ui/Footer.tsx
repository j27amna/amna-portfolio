import { site } from "@/lib/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>{site.keywords}</p>
    </footer>
  );
}
