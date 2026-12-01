/*import type { Chapter as C } from "@/lib/content";
import { splitSections } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import BatchReveal from "@/components/motion/BatchReveal";
import { Chapter } from "./Chapter";
import styles from "./Public.module.scss";

export default function Public({ chapter }: { chapter: C }) {
  const { sections } = splitSections(chapter.body);
  return (
    <Chapter chapter={chapter}>
      <BatchReveal>
        {sections.map((s) => (
          <article key={s.title} data-gsap className={styles.entry}>
            <Md source={s.raw} />
          </article>
        ))}
      </BatchReveal>
    </Chapter>
  );
}*/
