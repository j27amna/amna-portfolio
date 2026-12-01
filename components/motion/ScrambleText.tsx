"use client";
import { useRef, type ComponentProps } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/useMotion";

type Props = { children: string } & Omit<ComponentProps<"p">, "children">;

export default function ScrambleText({ children, ...rest }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  useMotion(ref, (el) => {
    gsap.to(el, {
      duration: 0.9,
      scrambleText: { text: children, chars: "01·+", speed: 0.6 },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  return (
    <p ref={ref} data-gsap {...rest}>
      {children}
    </p>
  );
}
