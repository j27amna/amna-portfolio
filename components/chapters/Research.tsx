import type { Chapter as C } from "@/lib/content";
import { tableRows } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import { Chapter } from "./Chapter";
import OrbitRows from "./OrbitRows";

export default function Research({ chapter }: { chapter: C }) {
  const { intro, rows } = tableRows(chapter.body);
  return (
    <Chapter chapter={chapter}>
      <Md source={intro} />
      <OrbitRows rows={rows.map(([title, why]) => ({ title, why }))} />
    </Chapter>
  );
}
