import { ImageResponse } from "next/og";

export const alt = "Vaibhav M.V. | Founder · Engineer · AI Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0c0c0c", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}>
        <div style={{ fontSize: 120 }}>Vaibhav M.V.</div>
        <div style={{ fontSize: 38, color: "#b3262e", marginTop: 24 }}>Founder · Engineer · AI Builder</div>
      </div>
    ),
    size
  );
}
