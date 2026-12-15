import { ImageResponse } from "next/og";

export const alt = "Daniel Koryat, Backend Engineer building production AI systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 90px",
          background: "radial-gradient(circle at 85% 15%, #312e81 0%, #0b1120 55%)",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 800,
            letterSpacing: -3,
            backgroundImage: "linear-gradient(90deg, #60a5fa, #c084fc)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Daniel Koryat
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 44, fontWeight: 600 }}>Backend Engineer · AI Systems</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 30, color: "#94a3b8" }}>
          Production RAG, LLM integration and real-time services on AWS
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 56 }}>
          {["Python", "FastAPI", "RAG", "AWS", "Terraform"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 14,
                fontSize: 26,
                background: "rgba(59,130,246,0.15)",
                color: "#bfdbfe",
                border: "1px solid rgba(96,165,250,0.35)",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
