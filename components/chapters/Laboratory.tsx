import type { Chapter } from "@/lib/content";
import { splitSections } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import SplitReveal from "@/components/motion/SplitReveal";
import ScrambleText from "@/components/motion/ScrambleText";
import LabTrack from "./LabTrack";
import styles from "./Laboratory.module.scss";

export default function Laboratory({ chapter }: { chapter: Chapter }) {
  const { intro, sections } = splitSections(chapter.body);
  const cards = sections.map((s) => ({
    title: s.title,
    summary: <Md source={s.body.split("\n").filter((l) => l.startsWith("- ")).slice(0, 2).join("\n")} />,
    detail: <Md source={s.body} />,
  }));
  return (
    <section id={chapter.slug} aria-labelledby={`${chapter.slug}-title`} className={styles.section}>
      <LabTrack
        cards={cards}
        head={
          <>
            <ScrambleText className={styles.label}>{chapter.label}</ScrambleText>
            <SplitReveal id={`${chapter.slug}-title`}>{chapter.title}</SplitReveal>
            <div className={styles.intro}>
              <Md source={intro} />
            </div>
          </>
        }
      />
    </section>
  );
}
