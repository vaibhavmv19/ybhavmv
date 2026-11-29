import { ImageResponse } from "next/og";

export const alt = "Vaibhav M.V. — Founder & CEO of ZAWDX";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0c0c0c", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}>
        <div style={{ fontSize: 120 }}>Vaibhav M.V.</div>
        <div style={{ fontSize: 36, color: "#b3262e", marginTop: 24 }}>Founder &amp; CEO, ZAWDX</div>
        <div style={{ fontSize: 28, color: "#a3a3a3", marginTop: 16 }}>AI · Software engineering · Automation</div>
      </div>
    ),
    size
  );
}
