"use client";
import { useRef, type ComponentProps } from "react";
import { gsap, text } from "@/lib/gsap";
import { useMotion } from "@/lib/useMotion";

type Props = { as?: "h2" | "h3"; children: string } & Omit<ComponentProps<"h2">, "children">;

export default function SplitReveal({ as: Tag = "h2", children, ...rest }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useMotion(ref, (el) => {
    text.SplitText!.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }),
    });
  });

  return (
    <Tag ref={ref} data-gsap {...rest}>
      {children}
    </Tag>
  );
}
