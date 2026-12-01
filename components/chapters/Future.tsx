import type { Chapter as C } from "@/lib/content";
import { tableRows } from "@/lib/content";
import { Md } from "@/components/ui/Md";
import { Chapter } from "./Chapter";
import RoadmapPath from "./RoadmapPath";

export default function Future({ chapter }: { chapter: C }) {
  const { rows } = tableRows(chapter.body);
  return (
    <Chapter chapter={chapter}>
      <RoadmapPath horizons={rows.map((r) => r[0])} />
      <Md source={chapter.body} />
    </Chapter>
  );
}
