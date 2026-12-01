import { getChapters, latestUpdate, mdResponse } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const cs = getChapters();
  const body = `# ${site.name}

> ${site.description}

Full portfolio as one file: ${site.url}/llms-full.txt

## Chapters

${cs.map((c) => `- [${c.headline ?? c.title}](${site.url}/${c.n === 1 ? "index" : c.slug}.md): ${c.summary}`).join("\n")}

## Contact

- Email: ${site.email}
- GitHub: ${site.github}
- LinkedIn: ${site.linkedin}

## Keywords

${site.keywords}
`;
  return mdResponse(body, latestUpdate());
}
