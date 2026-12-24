"use client";

import { useEffect, useState } from "react";

export function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem("corecode-splash-shown");
    if (!shown) {
      setVisible(true);
      const exitTimer = setTimeout(() => {
        setExiting(true);
      }, 2200);
      const removeTimer = setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("corecode-splash-shown", "1");
      }, 2800);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(removeTimer);
      };
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0a0a0f",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "opacity 0.6s ease, transform 0.6s ease",
        opacity: exiting ? 0 : 1,
        transform: exiting ? "scale(1.04)" : "scale(1)",
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      {/* Animated gradient background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, #E8955A12 0%, transparent 65%), radial-gradient(ellipse 40% 30% at 20% 70%, #D4603A08 0%, transparent 50%)",
          animation: "gradient-shift 6s ease infinite",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(232,149,90,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,149,90,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Central content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        {/* ASCII art logo */}
        <pre
          style={{
            fontFamily: "var(--font-geist-mono, 'Cascadia Code', 'Fira Code', monospace)",
            fontSize: "clamp(6px, 1.2vw, 13px)",
            lineHeight: 1.3,
            color: "#E8955A",
            textShadow: "0 0 20px #E8955A66, 0 0 40px #E8955A33",
            margin: 0,
            animation: "fade-up 0.6s ease forwards",
            whiteSpace: "pre",
            userSelect: "none",
          }}
        >{`  ██████╗ ██████╗ ██████╗ ███████╗
 ██╔════╝██╔═══██╗██╔══██╗██╔════╝
 ██║     ██║   ██║██████╔╝█████╗
 ██║     ██║   ██║██╔══██╗██╔══╝
 ╚██████╗╚██████╔╝██║  ██║███████╗
  ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝`}</pre>

        {/* Tagline with typing cursor */}
        <p
          style={{
            fontFamily: "var(--font-geist-mono, monospace)",
            fontSize: "14px",
            color: "#888",
            margin: 0,
            animation: "fade-up 0.6s ease 0.3s forwards",
            opacity: 0,
            letterSpacing: "0.08em",
          }}
          className="typing-cursor"
        >
          Any model. Every tool. Zero limits.
        </p>

        {/* Version tag */}
        <span
          style={{
            fontFamily: "var(--font-geist-mono, monospace)",
            fontSize: "11px",
            color: "#E8955A99",
            border: "1px solid #E8955A33",
            borderRadius: "4px",
            padding: "2px 8px",
            animation: "fade-up 0.6s ease 0.5s forwards",
            opacity: 0,
          }}
        >
          v0.2.4
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "#1e1e2e",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #D4603A, #E8955A, #f0a870)",
            boxShadow: "0 0 12px #E8955A88",
            animation: "progress-fill 2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
            width: "0%",
          }}
        />
      </div>

      <style>{`
        @keyframes progress-fill {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
