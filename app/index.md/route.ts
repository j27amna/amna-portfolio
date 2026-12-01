import { indexMarkdown, latestUpdate, mdResponse } from "@/lib/content";

export const dynamic = "force-static";

export const GET = () => mdResponse(indexMarkdown(), latestUpdate());
