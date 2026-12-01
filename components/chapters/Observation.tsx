import type { Chapter } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import ScrambleText from "@/components/motion/ScrambleText";
import styles from "./Observation.module.scss";

export default function Observation({ chapter }: { chapter: Chapter }) {
  return (
    <section id={chapter.slug} aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.inner}>
        <ScrambleText className={styles.label}>{chapter.label}</ScrambleText>
        <h1 id="hero-title" className={styles.name}>
          <span className={styles.rise}>{chapter.headline}</span>
        </h1>
        <div className={styles.body}>
          <Md source={chapter.body} />
        </div>
      </div>
    </section>
  );
}
