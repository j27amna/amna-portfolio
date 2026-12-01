import type { ComponentType } from "react";
import { getChapters, type Chapter } from "@/lib/content";
import Observation from "@/components/chapters/Observation";
import Journey from "@/components/chapters/Journey";
import Laboratory from "@/components/chapters/Laboratory";
import Research from "@/components/chapters/Research";
import Future from "@/components/chapters/Future";
import Contact from "@/components/chapters/Contact";

export const dynamic = "force-static";

const map: Record<string, ComponentType<{ chapter: Chapter }>> = {
  observation: Observation,
  journey: Journey,
  laboratory: Laboratory,
  research: Research,
  future: Future,
  contact: Contact,
};

export default function Page() {
  return (
    <main id="main">
      {getChapters().map((c) => {
        const View = map[c.slug];
        return <View key={c.slug} chapter={c} />;
      })}
    </main>
  );
}
