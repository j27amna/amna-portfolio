import { site } from "@/lib/site";
import styles from "./Add.module.scss";

export function Add({ note }: { note?: string }) {
  if (!site.showAddFlags) return null;
  return (
    <mark className={styles.add} title="Needs a real detail from Amna">
      [ADD{note ? ` ${note}` : ""}]
    </mark>
  );
}
