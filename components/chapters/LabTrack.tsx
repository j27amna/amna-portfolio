"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/useMotion";
import { bus } from "@/lib/scene-bus";
import styles from "./LabTrack.module.scss";

type Card = { title: string; summary: ReactNode; detail: ReactNode };

const light = (i: number) => {
  bus.active = i;
  bus.lastActive = performance.now();
};

export default function LabTrack({ head, cards }: { head: ReactNode; cards: Card[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open !== null) dialog.current?.showModal();
  }, [open]);

  useMotion(
    stage,
    (el) => {
      const vp = viewport.current!;
      const tr = track.current!;
      const dist = () => Math.max(tr.scrollWidth - vp.clientWidth, 0);
      el.dataset.pinned = "1";
      gsap.to(tr, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top+=56",
          end: () => `+=${dist()}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      return () => delete el.dataset.pinned;
    },
    "(min-width: 1100px)",
  );

  return (
    <div ref={stage} className={styles.stage}>
      <div className={styles.head}>{head}</div>
      <div ref={viewport} className={styles.viewport} tabIndex={0} role="region" aria-label="Experiments">
        <ul ref={track} className={styles.track} data-gsap>
          {cards.map((c, i) => (
            <li
              key={c.title}
              className={styles.card}
              onMouseEnter={() => light(i)}
              onMouseLeave={() => light(-1)}
              onFocus={() => light(i)}
              onBlur={() => light(-1)}
            >
              <h3>{c.title}</h3>
              <div className={styles.summary}>{c.summary}</div>
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(i)}>
                Open details<span className="sr-only">: {c.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="lab-dialog-title"
        data-lenis-prevent
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        {open !== null && (
          <div className={styles.dialogBody}>
            <h3 id="lab-dialog-title">{cards[open].title}</h3>
            {cards[open].detail}
            <button type="button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
