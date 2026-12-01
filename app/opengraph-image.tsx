import { ImageResponse } from "next/og";

export const alt = "KADEX — Digital tools for small and local businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#111211", color: "#f1eee7" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 96, height: 96, border: "2px solid #555", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, fontWeight: 700 }}>K</div>
          <div style={{ marginLeft: 32, fontSize: 72, fontWeight: 700, letterSpacing: 10 }}>KADEX</div>
        </div>
        <div style={{ marginTop: 56, fontSize: 56, color: "#d7c6a5", display: "flex" }}>Menus. Maps. Automation.</div>
        <div style={{ marginTop: 24, fontSize: 30, color: "#aaa", display: "flex" }}>Digital tools for small and local businesses</div>
      </div>
    ),
    size,
  );
}
