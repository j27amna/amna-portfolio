"use client";
import { useState } from "react";
import { useGSAP } from "@gsap/react";
import { setupGsap, ScrollTrigger } from "@/lib/gsap";
import styles from "./ChapterIndex.module.scss";

type Item = { n: number; slug: string; title: string };

export default function ChapterIndex({ chapters }: { chapters: Item[] }) {
  const [active, setActive] = useState(chapters[0].slug);

  useGSAP(() => {
    setupGsap();
    chapters.forEach((c) =>
      ScrollTrigger.create({
        trigger: `#${c.slug}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (s) => s.isActive && setActive(c.slug),
      }),
    );
  }, []);

  return (
    <nav aria-label="Chapters" className={styles.rail}>
      <ol>
        {chapters.map((c) => (
          <li key={c.slug}>
            <a
              href={`#${c.slug}`}
              aria-label={`Chapter ${String(c.n).padStart(2, "0")}: ${c.title}`}
              aria-current={active === c.slug ? "location" : undefined}
              title={c.title}
            >
              {String(c.n).padStart(2, "0")}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
