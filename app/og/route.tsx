import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "CLI de IA para Desenvolvedores";
  const sub = searchParams.get("sub") ?? "Qualquer modelo. Toda ferramenta. Zero limites.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#0a0a0f",
          display: "flex",
          flexDirection: "column",
          fontFamily: "monospace",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(232,149,90,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(232,149,90,0.06) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "900px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(232,149,90,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Border frame */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            right: "20px",
            bottom: "20px",
            border: "1px solid rgba(232,149,90,0.2)",
            borderRadius: "16px",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            height: "100%",
            padding: "60px 80px",
            gap: "60px",
          }}
        >
          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: "0px" }}>
            {/* Badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "rgba(232,149,90,0.1)",
                border: "1px solid rgba(232,149,90,0.3)",
                borderRadius: "999px",
                padding: "6px 16px",
                width: "fit-content",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#E8955A",
                }}
              />
              <span style={{ color: "#E8955A", fontSize: "16px", letterSpacing: "2px" }}>
                OPEN SOURCE · v0.2.4
              </span>
            </div>

            {/* Logo + Title */}
            <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "12px" }}>
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  backgroundColor: "#111118",
                  border: "1px solid rgba(232,149,90,0.3)",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "36px",
                }}
              >
                {"⬡"}
              </div>
              <span style={{ color: "white", fontSize: "56px", fontWeight: 800, letterSpacing: "-2px" }}>
                CoreCode
              </span>
            </div>

            {/* Subtitle */}
            <div style={{ color: "#888", fontSize: "22px", marginBottom: "36px", lineHeight: 1.4 }}>
              {title}
            </div>

            {/* Tagline */}
            <div
              style={{
                color: "#E8955A",
                fontSize: "28px",
                fontWeight: 700,
                marginBottom: "36px",
              }}
            >
              {sub}
            </div>

            {/* Install commands */}
            <div style={{ display: "flex", gap: "12px" }}>
              <div
                style={{
                  backgroundColor: "#111118",
                  border: "1px solid rgba(232,149,90,0.25)",
                  borderRadius: "10px",
                  padding: "12px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span style={{ color: "#E8955A", fontSize: "16px" }}>$</span>
                <span style={{ color: "#888", fontSize: "15px" }}>npm i -g @estevamsl/corecode</span>
              </div>
              <div
                style={{
                  backgroundColor: "rgba(232,149,90,0.1)",
                  border: "1px solid rgba(232,149,90,0.3)",
                  borderRadius: "10px",
                  padding: "12px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ color: "#E8955A", fontSize: "14px", fontWeight: 600 }}>MIT</span>
                <span style={{ color: "#666", fontSize: "13px" }}>·</span>
                <span style={{ color: "#666", fontSize: "14px" }}>Node 20+</span>
              </div>
            </div>

            {/* Provider chips */}
            <div style={{ display: "flex", gap: "8px", marginTop: "20px", flexWrap: "wrap" }}>
              {["Groq", "OpenAI", "Gemini", "Anthropic", "Mistral", "Ollama", "+342"].map((p) => (
                <div
                  key={p}
                  style={{
                    backgroundColor: "#0d0d14",
                    border: "1px solid #1e1e2e",
                    borderRadius: "6px",
                    padding: "4px 12px",
                    color: "#555",
                    fontSize: "13px",
                  }}
                >
                  {p}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Terminal mockup */}
          <div
            style={{
              width: "420px",
              backgroundColor: "#111118",
              border: "1px solid #1e1e2e",
              borderRadius: "14px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              flexShrink: 0,
            }}
          >
            {/* Terminal header */}
            <div
              style={{
                backgroundColor: "#0d0d14",
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#FF5F57" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#28CA41" }} />
              <span style={{ color: "#333", fontSize: "12px", marginLeft: "8px" }}>
                CoreCode — groq/llama-3.3-70b
              </span>
            </div>

            {/* Terminal body */}
            <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={{ color: "#E8955A" }}>●</span>
                <span style={{ color: "#555", fontSize: "13px" }}>groq · llama-3.3-70b · tools: on</span>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={{ color: "#444" }}>›</span>
                <span style={{ color: "#e8e8f0", fontSize: "13px" }}>write a React hook for debounce</span>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={{ color: "#E8955A" }}>●</span>
                <span style={{ color: "#777", fontSize: "12px" }}>Here's a TypeScript debounce hook:</span>
              </div>
              <div style={{ backgroundColor: "#0d0d14", borderRadius: "8px", padding: "12px", marginTop: "4px" }}>
                <div style={{ color: "#569CD6", fontSize: "12px" }}>{"function"} <span style={{ color: "#DCDCAA" }}>useDebounce</span><span style={{ color: "#D4D4D4" }}>&lt;T&gt;(</span></div>
                <div style={{ color: "#9CDCFE", fontSize: "12px", marginLeft: "16px" }}>value: <span style={{ color: "#4EC9B0" }}>T</span>,</div>
                <div style={{ color: "#9CDCFE", fontSize: "12px", marginLeft: "16px" }}>delay: <span style={{ color: "#4EC9B0" }}>number</span></div>
                <div style={{ color: "#D4D4D4", fontSize: "12px" }}>{")"}: <span style={{ color: "#4EC9B0" }}>T</span> {"{"}</div>
                <div style={{ color: "#D4D4D4", fontSize: "12px", marginLeft: "16px" }}>{"// ..."}</div>
                <div style={{ color: "#D4D4D4", fontSize: "12px" }}>{"}"}</div>
              </div>
              <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                <span style={{ color: "#444" }}>›</span>
                <div style={{ width: "8px", height: "16px", backgroundColor: "#E8955A", borderRadius: "2px" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "44px",
            backgroundColor: "rgba(13,13,20,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 80px",
            borderTop: "1px solid #1a1a24",
          }}
        >
          <span style={{ color: "#333", fontSize: "12px" }}>core-code-landing.vercel.app</span>
          <span style={{ color: "#E8955A", fontSize: "12px" }}>● github.com/estevam5s/CoreCode</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
