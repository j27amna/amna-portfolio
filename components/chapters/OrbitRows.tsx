"use client";
import { bus } from "@/lib/scene-bus";
import styles from "./OrbitRows.module.scss";

const light = (i: number) => {
  bus.active = i;
  bus.lastActive = performance.now();
};

export default function OrbitRows({ rows }: { rows: { title: string; why: string }[] }) {
  return (
    <ol className={styles.rows}>
      {rows.map((r, i) => (
        <li key={r.title}>
          <details
            onMouseEnter={() => light(i)}
            onMouseLeave={() => light(-1)}
            onFocus={() => light(i)}
            onBlur={() => light(-1)}
          >
            <summary>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              {r.title}
            </summary>
            <p>{r.why}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}
