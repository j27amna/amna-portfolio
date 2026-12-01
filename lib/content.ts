import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { site } from "./site";

export type Chapter = {
  n: number;
  slug: string;
  title: string;
  headline?: string;
  label: string;
  summary: string;
  updated: string;
  body: string;
};

const dir = path.join(process.cwd(), "content");
const ADD = /\[ADD([^\]]*)\]/g;

const tokens = (s: string) =>
  s
    .replaceAll("{{email}}", site.email)
    .replaceAll("{{github}}", site.github)
    .replaceAll("{{linkedin}}", site.linkedin)
    /*.replaceAll("{{resume}}", site.resumeUrl ? `[Résumé](${site.resumeUrl})` : "Résumé [ADD PDF]");*/

let cache: Chapter[] | null = null;

export function getChapters(): Chapter[] {
  cache ??= fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return {
        n: Number(data.chapter),
        slug: String(data.slug),
        title: String(data.title),
        headline: data.headline ? String(data.headline) : undefined,
        label: String(data.label),
        summary: String(data.summary),
        updated: new Date(data.updated).toISOString().slice(0, 10),
        body: tokens(content.trim()),
      };
    });
  return cache;
}

export const pad = (n: number) => String(n).padStart(2, "0");

/** Body as markdown for twins: [ADD] kept when flags are on, stripped otherwise. */
export const plain = (s: string) => (site.showAddFlags ? s : s.replace(ADD, "").replace(/ +([.,])/g, "$1"));

/** Wrap [ADD …] markers for MDX rendering. */
export const markAdd = (s: string) =>
  s.replace(ADD, (_m, note: string) => (note.trim() ? `<Add note=${JSON.stringify(note.trim())} />` : "<Add />"));

const demote = (s: string, by = 1) => s.replace(/^(#{1,5}) /gm, (_m, h: string) => `${"#".repeat(h.length + by)} `);

export function chapterMarkdown(c: Chapter, level: 1 | 2 = 1): string {
  const h = "#".repeat(level);
  const body = plain(level === 2 ? demote(c.body, 1) : c.body);
  return `${h} ${c.headline ?? c.title}\n\n_${c.label} · updated ${c.updated}_\n\n${body}\n`;
}

export function indexMarkdown(): string {
  const cs = getChapters();
  return `# ${site.name}\n\n${site.description}\n\n${cs.map((c) => chapterMarkdown(c, 2)).join("\n")}\n---\n\n${site.keywords}\n`;
}

export const latestUpdate = () => getChapters().map((c) => c.updated).sort().at(-1)!;

export function mdResponse(body: string, updated: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Last-Modified": new Date(updated).toUTCString(),
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate",
    },
  });
}

export function splitSections(body: string) {
  const parts = body.split(/^(?=## )/m);
  const intro = parts[0].startsWith("## ") ? "" : parts.shift()!.trim();
  return {
    intro,
    sections: parts.map((p) => {
      const [h, ...rest] = p.split("\n");
      return { title: h.replace(/^## /, "").trim(), raw: p.trim(), body: rest.join("\n").trim() };
    }),
  };
}

/** Markdown table → rows of plain cells (header and separator dropped). */
export function tableRows(body: string): { intro: string; rows: string[][] } {
  const lines = body.split("\n");
  const first = lines.findIndex((l) => l.startsWith("|"));
  const cells = (l: string) => l.split("|").slice(1, -1).map((c) => c.replaceAll("**", "").trim());
  return {
    intro: lines.slice(0, first).join("\n").trim(),
    rows: lines.slice(first).filter((l) => l.startsWith("|")).slice(2).map(cells),
  };
}

const chapterBody = (slug: string) => getChapters().find((c) => c.slug === slug)?.body ?? "";

export function sceneCounts() {
  const timeline = splitSections(chapterBody("journey")).sections.find((s) => s.title === "Timeline")?.body ?? "";
  return {
    experiments: chapterBody("laboratory").match(/^## Experiment/gm)?.length ?? 0,
    milestones: timeline.match(/^\d+\./gm)?.length ?? 0,
    interests: tableRows(chapterBody("research")).rows.length,
    horizons: tableRows(chapterBody("future")).rows.length,
  };
}
