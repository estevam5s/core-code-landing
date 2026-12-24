"use client";

import { useEffect, useState, useRef } from "react";
import { clsx } from "clsx";

interface TerminalLine {
  text: string;
  type: "prompt" | "output" | "orange" | "dim" | "banner" | "box" | "empty";
  delay?: number;
}

const SESSION_LINES: TerminalLine[] = [
  { type: "banner", text: " + Any model. Every tool. Zero limits. +", delay: 0 },
  { type: "empty", text: "", delay: 300 },
  { type: "box", text: "┌──────────────────────────────────────┐", delay: 400 },
  { type: "box", text: "│  Provider  Groq                      │", delay: 500 },
  { type: "box", text: "│  Model     llama-3.3-70b-versatile   │", delay: 600 },
  { type: "box", text: "│  Endpoint  https://api.groq.com      │", delay: 700 },
  { type: "box", text: "└──────────────────────────────────────┘", delay: 800 },
  { type: "empty", text: "", delay: 900 },
  { type: "orange", text: " ● cloud   Ready — type /help", delay: 1000 },
  { type: "empty", text: "", delay: 1200 },
  { type: "prompt", text: "> explain async/await in TypeScript", delay: 1400 },
  { type: "empty", text: "", delay: 2200 },
  { type: "orange", text: " ● ", delay: 2300 },
  { type: "output", text: "Async/await is syntactic sugar over Promises.", delay: 2400 },
  { type: "output", text: "", delay: 2500 },
  { type: "output", text: "  async function fetchUser(id: string): Promise<User> {", delay: 2600 },
  { type: "output", text: "    const res = await fetch(`/api/users/${id}`);", delay: 2750 },
  { type: "output", text: "    return res.json();", delay: 2900 },
  { type: "output", text: "  }", delay: 3000 },
  { type: "empty", text: "", delay: 3100 },
  { type: "output", text: "The `await` keyword suspends execution until the", delay: 3200 },
  { type: "output", text: "Promise resolves, without blocking the event loop.", delay: 3350 },
  { type: "empty", text: "", delay: 3500 },
  { type: "prompt", text: "> /model llama-3.1-8b-instant", delay: 3800 },
  { type: "orange", text: " ● llama-3.1-8b-instant", delay: 4200 },
  { type: "empty", text: "", delay: 4400 },
  { type: "prompt", text: "> /provider openai", delay: 4700 },
  { type: "orange", text: " ● openai · gpt-4o", delay: 5100 },
];

interface TerminalProps {
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
}

export function Terminal({ className, autoPlay = true, loop = true }: TerminalProps) {
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(autoPlay);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  const startAnimation = () => {
    setVisibleLines([]);
    setCurrentIndex(0);
    setIsRunning(true);
  };

  useEffect(() => {
    if (!isRunning) return;

    clearTimeouts();

    SESSION_LINES.forEach((line, i) => {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
        if (i === SESSION_LINES.length - 1) {
          if (loop) {
            const restartTimeout = setTimeout(() => {
              setVisibleLines([]);
            }, 3000);
            timeoutsRef.current.push(restartTimeout);
          }
        }
      }, line.delay ?? i * 150);
      timeoutsRef.current.push(timeout);
    });

    return () => clearTimeouts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, currentIndex]);

  // Re-trigger when visibleLines is cleared (loop restart)
  useEffect(() => {
    if (visibleLines.length === 0 && isRunning && loop) {
      const t = setTimeout(() => {
        SESSION_LINES.forEach((line, i) => {
          const timeout = setTimeout(() => {
            setVisibleLines((prev) => [...prev, line]);
            if (containerRef.current) {
              containerRef.current.scrollTop = containerRef.current.scrollHeight;
            }
          }, line.delay ?? i * 150);
          timeoutsRef.current.push(timeout);
        });
      }, 500);
      timeoutsRef.current.push(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleLines.length]);

  return (
    <div
      className={clsx(
        "rounded-xl border border-[#E8955A33] bg-[#0d0d14] overflow-hidden font-mono text-sm glow-orange",
        className
      )}
    >
      {/* Terminal title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e1e2e] bg-[#111118]">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-[#666] flex-1">corecode — zsh</span>
        <button
          onClick={startAnimation}
          className="text-xs text-[#E8955A66] hover:text-[#E8955A] transition-colors"
          title="Restart animation"
        >
          ↺
        </button>
      </div>

      {/* Terminal content */}
      <div
        ref={containerRef}
        className="p-4 h-72 overflow-y-auto terminal-scroll space-y-0.5"
      >
        {visibleLines.map((line, i) => (
          <TerminalLineComponent key={i} line={line} />
        ))}
        {/* Blinking cursor */}
        <span className="inline-block w-2 h-4 bg-[#E8955A] cursor-blink align-middle" />
      </div>
    </div>
  );
}

function TerminalLineComponent({ line }: { line: TerminalLine }) {
  switch (line.type) {
    case "banner":
      return (
        <div className="text-[#E8955A] font-bold text-center py-1">
          {line.text}
        </div>
      );
    case "box":
      return <div className="text-[#E8955A88]">{line.text}</div>;
    case "prompt":
      return (
        <div className="text-white">
          <span className="text-[#666]"></span>
          <span className="text-[#E8955A]">{line.text.substring(0, 2)}</span>
          <span className="text-white">{line.text.substring(2)}</span>
        </div>
      );
    case "orange":
      return <div className="text-[#E8955A]">{line.text}</div>;
    case "dim":
      return <div className="text-[#666]">{line.text}</div>;
    case "output":
      return <div className="text-[#a8a8b8] pl-4">{line.text}</div>;
    case "empty":
      return <div className="h-2" />;
    default:
      return <div className="text-[#e8e8f0]">{line.text}</div>;
  }
}

// Mini terminal for step demos
interface MiniTerminalProps {
  lines: string[];
  highlightLine?: number;
  className?: string;
}

export function MiniTerminal({ lines, highlightLine, className }: MiniTerminalProps) {
  return (
    <div className={clsx("rounded-lg border border-[#E8955A22] bg-[#0d0d14] overflow-hidden font-mono text-sm", className)}>
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[#1e1e2e] bg-[#111118]">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f5766]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e66]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#28c84066]" />
        <span className="ml-2 text-xs text-[#444]">terminal</span>
      </div>
      <div className="p-3 space-y-1">
        {lines.map((line, i) => (
          <div
            key={i}
            className={clsx(
              "text-xs",
              highlightLine === i ? "text-[#E8955A]" : line.startsWith("$") || line.startsWith(">") ? "text-white" : "text-[#a8a8b8]"
            )}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
