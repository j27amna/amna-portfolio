import { notFound } from "next/navigation";
import { chapterMarkdown, getChapters, mdResponse } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => getChapters().map((c) => ({ chapter: `${c.slug}.md` }));

export async function GET(_req: Request, { params }: { params: Promise<{ chapter: string }> }) {
  const { chapter } = await params;
  const c = getChapters().find((x) => `${x.slug}.md` === chapter);
  if (!c) notFound();
  return mdResponse(chapterMarkdown(c), c.updated);
}
