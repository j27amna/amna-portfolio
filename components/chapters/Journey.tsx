import type { Chapter as C } from "@/lib/content";
import { splitSections } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import WordIlluminate from "@/components/motion/WordIlluminate";
import { Chapter } from "./Chapter";
import styles from "./Journey.module.scss";

export default function Journey({ chapter }: { chapter: C }) {
  const { sections } = splitSections(chapter.body);
  const pick = (t: string) => sections.find((s) => s.title === t)?.raw ?? "";
  const rest = sections.filter((s) => s.title !== "Timeline" && s.title !== "Narrative");
  return (
    <Chapter chapter={chapter}>
      <Md source={rest[0].raw} />
      <div className={styles.split}>
        <div className={styles.timeline}>
          <Md source={pick("Timeline")} />
        </div>
        <div>
          <Md source={pick("Narrative")} />
        </div>
      </div>
      <Md source={rest.slice(1).map((s) => s.raw).join("\n\n")} />
      <WordIlluminate heading="Narrative" also="Timeline" />
    </Chapter>
  );
}
