"use client";
import { useRef } from "react";
import { gsap, text } from "@/lib/gsap";
import { useMotion } from "@/lib/useMotion";

/** Scroll-scrubbed word illumination for the list after the h3 named `heading`; `also` is a second list lit item by item. */
export default function WordIlluminate({ heading, also }: { heading: string; also?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useMotion(ref, (el) => {
    const section = el.closest("section");
    const listAfter = (name: string) =>
      [...(section?.querySelectorAll("h3") ?? [])].find((x) => x.textContent?.trim() === name)?.nextElementSibling;
    const list = listAfter(heading);
    if (!list) return;
    list.setAttribute("data-gsap", "");
    const split = text.SplitText!.create(Array.from(list.querySelectorAll("li")), { type: "words" });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: list, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
    });
    tl.fromTo(split.words, { opacity: 0.15 }, { opacity: 1, ease: "none", stagger: 0.1 }, 0);
    const other = also ? listAfter(also) : null;
    if (other) {
      other.setAttribute("data-gsap", "");
      const items = Array.from(other.querySelectorAll("li"));
      tl.fromTo(items, { opacity: 0.3 }, { opacity: 1, ease: "none", stagger: { each: 0.1 * (split.words.length / items.length) } }, 0);
    }
  });

  return <span ref={ref} hidden />;
}
