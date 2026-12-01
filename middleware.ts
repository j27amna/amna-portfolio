import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const wantsMd = (req.headers.get("accept") ?? "").includes("text/markdown");
  const res = wantsMd ? NextResponse.rewrite(new URL("/index.md", req.url)) : NextResponse.next();
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = { matcher: ["/"] };
