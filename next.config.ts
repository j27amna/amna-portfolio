import type { NextConfig } from "next";
import path from "node:path";

const styles = path.join(process.cwd(), "styles");

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  sassOptions: { includePaths: [styles], loadPaths: [styles] },
  webpack(cfg) {
    cfg.module.rules.push({ test: /\.glsl$/, type: "asset/source" });
    return cfg;
  },
};
export default config;
