import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end",
          padding: 80, color: "#EEF1FF", background: "linear-gradient(180deg,#04060F,#0C1230)",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4 }}>{site.name}</div>
        <div style={{ fontSize: 36, color: "#A7B0D6", marginTop: 16 }}>AI student and builder from Karachi</div>
      </div>
    ),
    size,
  );
}
