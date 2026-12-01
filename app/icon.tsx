import { ImageResponse } from "next/og";

export const size = { width: 3, height: 3 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<div style={{ width: 3, height: 3, borderRadius: "50%", background: "#0b010e" }} />, size);
}

