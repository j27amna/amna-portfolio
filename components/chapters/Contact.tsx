import type { Chapter as C } from "@/lib/content";
import { site } from "@/lib/site";
import { Md } from "@/components/ui/Md";
import MagneticLink from "@/components/motion/MagneticLink";
import { Chapter } from "./Chapter";
import styles from "./Contact.module.scss";

export default function Contact({ chapter }: { chapter: C }) {
  return (
    <Chapter chapter={chapter}>
      <MagneticLink href={`mailto:${site.email}`} className={styles.cta}>
        {site.email}
      </MagneticLink>
      <Md source={chapter.body} />
    </Chapter>
  );
}
