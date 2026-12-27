import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      background: "#101d26", color: "#f3f6fa", padding: 78,
      justifyContent: "space-between", borderLeft: "20px solid #83e6bc",
    }}>
      <div style={{ display: "flex", fontSize: 30, color: "#83e6bc", letterSpacing: 5 }}>SOFTWARE PORTFOLIO</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 78, letterSpacing: -3 }}>{PROFILE.name}</div>
        <div style={{ display: "flex", fontSize: 39, marginTop: 20, color: "#c3d5df" }}>Web applications, APIs and machine learning</div>
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#83e6bc" }}>{PROFILE.location}</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
