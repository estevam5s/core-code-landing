type SocialImageProps = {
  title: string;
  subtitle: string;
  eyebrow?: string;
};

const PROVIDERS = ["Groq", "OpenAI", "Gemini", "Anthropic", "Ollama", "OpenRouter"];

export function SocialImage({
  title,
  subtitle,
  eyebrow = "OPEN SOURCE | CLI DE IA",
}: SocialImageProps) {
  return (
    <div
      style={{
        width: "1200px",
        height: "630px",
        background: "linear-gradient(180deg, #0c0c12 0%, #08080d 100%)",
        color: "#f4f4f7",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(232,149,90,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(232,149,90,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          opacity: 0.55,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: "-10% auto auto -8%",
          width: "720px",
          height: "720px",
          borderRadius: "999px",
          background: "radial-gradient(circle, rgba(232,149,90,0.22) 0%, rgba(232,149,90,0.06) 34%, transparent 72%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "-120px",
          right: "-80px",
          width: "580px",
          height: "580px",
          borderRadius: "999px",
          background: "radial-gradient(circle, rgba(74,158,255,0.16) 0%, rgba(74,158,255,0.04) 36%, transparent 72%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "80px",
          left: "560px",
          width: "520px",
          height: "2px",
          transform: "rotate(-22deg)",
          background: "linear-gradient(90deg, transparent, rgba(232,149,90,0.95), transparent)",
          boxShadow: "0 0 32px rgba(232,149,90,0.55)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "168px",
          left: "640px",
          width: "360px",
          height: "1px",
          transform: "rotate(-22deg)",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
          boxShadow: "0 0 24px rgba(255,255,255,0.18)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: "22px",
          borderRadius: "24px",
          border: "1px solid rgba(232,149,90,0.18)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03)",
        }}
      />

      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "58px 64px",
          gap: "36px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "58%",
            paddingRight: "8px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: "10px",
                padding: "8px 16px",
                borderRadius: "999px",
                background: "rgba(232,149,90,0.1)",
                border: "1px solid rgba(232,149,90,0.26)",
                color: "#f0b287",
                fontSize: "16px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#E8955A",
                  boxShadow: "0 0 18px rgba(232,149,90,0.8)",
                }}
              />
              <span>{eyebrow}</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginTop: "26px",
              }}
            >
              <div
                style={{
                  width: "68px",
                  height: "68px",
                  borderRadius: "18px",
                  background: "linear-gradient(180deg, rgba(232,149,90,0.16) 0%, rgba(232,149,90,0.06) 100%)",
                  border: "1px solid rgba(232,149,90,0.24)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#E8955A",
                  boxShadow: "0 12px 40px rgba(232,149,90,0.12)",
                }}
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "10px",
                    border: "3px solid #E8955A",
                    transform: "rotate(45deg)",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div
                  style={{
                    fontSize: "52px",
                    fontWeight: 800,
                    letterSpacing: "-0.05em",
                    color: "#ffffff",
                  }}
                >
                  CoreCode
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    color: "#8a8a97",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  Multi-model AI CLI for developers
                </div>
              </div>
            </div>

            <div
              style={{
                fontSize: "60px",
                lineHeight: 1.02,
                fontWeight: 800,
                letterSpacing: "-0.055em",
                marginTop: "34px",
                maxWidth: "620px",
                color: "#f7f7fb",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {title}
            </div>

            <div
              style={{
                marginTop: "18px",
                fontSize: "24px",
                lineHeight: 1.45,
                color: "#b4b4c0",
                maxWidth: "610px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {PROVIDERS.map((provider) => (
                <div
                  key={provider}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 12px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(15,15,24,0.82)",
                    color: "#d1d1da",
                    fontSize: "15px",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "999px",
                      background: provider === "OpenRouter" ? "#4a9eff" : "#E8955A",
                    }}
                  />
                  <span>{provider}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "14px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 18px",
                  borderRadius: "14px",
                  background: "#0f0f17",
                  border: "1px solid rgba(232,149,90,0.22)",
                  boxShadow: "0 10px 32px rgba(0,0,0,0.3)",
                  color: "#c7c7d2",
                  fontSize: "17px",
                }}
              >
                <span style={{ color: "#E8955A" }}>$</span>
                <span>npm i -g @estevamsl/corecode</span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 16px",
                  borderRadius: "14px",
                  background: "rgba(232,149,90,0.09)",
                  border: "1px solid rgba(232,149,90,0.2)",
                  color: "#efb58f",
                  fontSize: "16px",
                }}
              >
                <span>MIT</span>
                <span style={{ color: "#9e9ead" }}>/</span>
                <span style={{ color: "#c7c7d2" }}>348+ modelos</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            width: "42%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "420px",
              height: "420px",
              borderRadius: "32px",
              background: "radial-gradient(circle, rgba(232,149,90,0.16) 0%, rgba(232,149,90,0.04) 42%, transparent 72%)",
              filter: "blur(10px)",
            }}
          />

          <div
            style={{
              width: "430px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(19,19,29,0.98) 0%, rgba(13,13,20,0.98) 100%)",
              border: "1px solid rgba(232,149,90,0.14)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 18px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.015)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "999px", background: "#ff5f57" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "999px", background: "#ffbd2e" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "999px", background: "#28c840" }} />
              </div>
              <div style={{ color: "#70707f", fontSize: "13px" }}>corecode session</div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                padding: "22px",
                minHeight: "368px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "32px",
                  right: "-12px",
                  width: "220px",
                  height: "220px",
                  borderRadius: "999px",
                  background: "radial-gradient(circle, rgba(74,158,255,0.14) 0%, transparent 70%)",
                }}
              />

              <div style={{ display: "flex", gap: "10px", color: "#9d9dac", fontSize: "15px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    marginTop: "4px",
                    borderRadius: "999px",
                    background: "#E8955A",
                  }}
                />
                <span>provider: groq</span>
                <span style={{ color: "#4a9eff" }}>model: llama-3.3-70b</span>
              </div>

              <div style={{ display: "flex", gap: "10px", color: "#f1f1f5", fontSize: "17px" }}>
                <span style={{ color: "#636372" }}>{">"}</span>
                <span>audit this Next.js landing page for mobile issues</span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "16px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.028)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div style={{ display: "flex", gap: "10px", color: "#c7c7d3", fontSize: "15px" }}>
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      marginTop: "4px",
                      borderRadius: "999px",
                      background: "#22c55e",
                    }}
                  />
                  <span>Hero mouse effect limited to desktop</span>
                </div>
                <div style={{ display: "flex", gap: "10px", color: "#c7c7d3", fontSize: "15px" }}>
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      marginTop: "4px",
                      borderRadius: "999px",
                      background: "#22c55e",
                    }}
                  />
                  <span>Touch scroll preserved on mobile</span>
                </div>
                <div style={{ display: "flex", gap: "10px", color: "#c7c7d3", fontSize: "15px" }}>
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      marginTop: "4px",
                      borderRadius: "999px",
                      background: "#22c55e",
                    }}
                  />
                  <span>OG banner rendered for social sharing</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  color: "#9d9dac",
                  fontSize: "14px",
                  marginTop: "2px",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    marginTop: "3px",
                    borderRadius: "999px",
                    background: "#E8955A",
                  }}
                />
                <span>ready to ship</span>
              </div>

              <div
                style={{
                  marginTop: "auto",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "10px",
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div style={{ color: "#5e5e6a", fontSize: "13px" }}>github.com/estevam5s/CoreCode</div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#f0b287", fontSize: "13px" }}>
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "999px",
                      background: "#22c55e",
                      boxShadow: "0 0 12px rgba(34,197,94,0.6)",
                    }}
                  />
                  <span>online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
