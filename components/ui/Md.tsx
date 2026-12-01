import type { ComponentProps } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { markAdd } from "@/lib/content";
import { Add } from "./Add";
import styles from "./Md.module.scss";

const components = {
  Add,
  h2: (p: ComponentProps<"h3">) => <h3 {...p} />,
  h3: (p: ComponentProps<"h4">) => <h4 {...p} />,
  table: (p: ComponentProps<"table">) => (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label="Scrollable table">
      <table {...p} />
    </div>
  ),
};

export function Md({ source }: { source: string }) {
  return (
    <MDXRemote source={markAdd(source)} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
  );
}
