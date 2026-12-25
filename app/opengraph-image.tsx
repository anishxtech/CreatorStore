import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Creator Store: tripods, lights, and stands for creators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "linear-gradient(135deg, #0d2a22, #06100d)",
        color: "#ffffff",
      }}
    >
      <div style={{ fontSize: 104, color: "#7ebfaa" }}>{site.name}</div>
      <div style={{ fontSize: 48, marginTop: 24 }}>
        Tripods, lights, and stands for creators
      </div>
      <div style={{ fontSize: 32, marginTop: 40, color: "#a9bab3" }}>
        Delivery across Nepal · Cash on delivery
      </div>
    </div>,
    size,
  );
}
