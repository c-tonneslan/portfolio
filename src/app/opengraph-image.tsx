import { ImageResponse } from "next/og";

// Built once at build time; no function runs per request.
export const dynamic = "force-static";

export const alt = "Charlie Tonneslan, software engineer: LLM apps and data tools for cities and transit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 75% 10%, #1b3b5c 0%, #08090a 55%)",
          color: "#f4f5f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#6bd1ff", letterSpacing: 2 }}>
          CHARLIE TONNESLAN
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>LLM apps and data tools</span>
          <span style={{ color: "#8fdcff" }}>for cities and transit.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9aa3ad" }}>
          RAG · tool-calling agents · evals · TypeScript, Go, Python · Philadelphia
        </div>
      </div>
    ),
    size
  );
}
