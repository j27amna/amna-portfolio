import type { Chapter as C } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import SplitReveal from "@/components/motion/SplitReveal";
import ScrambleText from "@/components/motion/ScrambleText";
import styles from "./Chapter.module.scss";

export function Chapter({ chapter, children }: { chapter: C; children?: React.ReactNode }) {
  const id = `${chapter.slug}-title`;
  return (
    <section id={chapter.slug} aria-labelledby={id} className={styles.chapter}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <ScrambleText className={styles.label}>{chapter.label}</ScrambleText>
          <SplitReveal id={id}>{chapter.title}</SplitReveal>
        </header>
        <div className={`${styles.panel} ${styles.prose}`}>
          {children ?? <Md source={chapter.body} />}
        </div>
      </div>
    </section>
  );
}
