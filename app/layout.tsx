import type { Metadata, Viewport } from "next";
import { Sora, Geist, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { jsonLd } from "@/lib/jsonld";
import Nav from "@/components/ui/Nav";
import ChapterIndex from "@/components/ui/ChapterIndex";
import Footer from "@/components/ui/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getChapters, sceneCounts } from "@/lib/content";
import Marquee from "@/components/motion/Marquee";
import SceneMount from "@/components/webgl/SceneMount";
import "@/styles/global.scss";

const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — AI student and builder`, template: `%s · ${site.name}` },
  description: site.description,
  keywords: site.keywords.split(", "),
  authors: [{ name: site.name, url: site.github }],
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#04060F", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <div className="field" aria-hidden="true" />
        <SceneMount slugs={getChapters().map((c) => c.slug)} counts={sceneCounts()} />
        <SmoothScroll>
          <Nav />
          <ChapterIndex chapters={getChapters().map(({ n, slug, title }) => ({ n, slug, title }))} />
          {children}
          <Marquee />
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
