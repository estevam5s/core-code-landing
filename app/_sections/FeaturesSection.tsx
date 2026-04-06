import { Brain, Code2, Shuffle, TerminalSquare, Wrench, GitFork, Search, FileCode, Diff, Shield } from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "Multi-Model AI",
    description: "Switch between Groq (llama-3.3-70b), OpenAI (GPT-4o), Gemini (Flash 2.0), Anthropic (Claude), and local Ollama models in real-time. One CLI, every model.",
    badge: null,
    highlight: true,
  },
  {
    icon: Code2,
    title: "Code Agent",
    description: "CoreCode reads your files, understands your project structure, proposes colorized diffs, and applies changes. Ask it to refactor, fix bugs, or add features — it does the work.",
    badge: "Agent",
    highlight: false,
  },
  {
    icon: TerminalSquare,
    title: "Bash Tool",
    description: "Prefix any command with ! to execute it in the shell. CoreCode asks for confirmation, runs the command, captures stdout/stderr, and injects the output into the AI context.",
    badge: null,
    highlight: false,
  },
  {
    icon: Search,
    title: "Web Search",
    description: "Use /search <query> to search the web via DuckDuckGo. Results are summarized and injected into the conversation, giving the AI real-time external knowledge.",
    badge: null,
    highlight: false,
  },
  {
    icon: FileCode,
    title: "File Reader",
    description: "Mention any file in your message and CoreCode auto-reads it. Supports @file, @glob patterns, or natural language — 'read src/index.ts'. Context injected before the API call.",
    badge: null,
    highlight: false,
  },
  {
    icon: Diff,
    title: "Diff & Apply",
    description: "When the AI proposes code changes with // FILE: markers, CoreCode shows a colorized line-by-line diff and asks 'Apply this diff? [y/N]' before touching any files.",
    badge: "Beta",
    highlight: false,
  },
  {
    icon: Shuffle,
    title: "Zero Lock-in",
    description: "Your keys, your data, your conversations. CoreCode reads from .env, never phones home, stores nothing in the cloud. Switch providers with a single /provider command.",
    badge: null,
    highlight: false,
  },
  {
    icon: Shield,
    title: "No Telemetry",
    description: "MIT licensed. Fully auditable source code. No tracking, no analytics, no crash reporting. What runs on your machine stays on your machine. Always.",
    badge: null,
    highlight: false,
  },
  {
    icon: GitFork,
    title: "Open Source",
    description: "Fork it, extend it, contribute back. Built on the openclaude base, refactored into a fully independent REPL. 100% TypeScript, Bun-compiled to a single cli.mjs.",
    badge: null,
    highlight: false,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      {/* Glow line top */}
      <div className="glow-line mb-0 opacity-30 absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Everything your terminal needs
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            CoreCode is purpose-built for developers who live in the terminal.
            No bloat. No distractions. Just your AI, your tools, your workflow.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`card-hover glass rounded-xl p-6 group transition-all duration-300 hover:bg-[#13131f] ${feat.highlight ? "border-[#E8955A22] bg-[#E8955A05]" : ""}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#E8955A12] flex items-center justify-center group-hover:bg-[#E8955A22] transition-colors">
                    <Icon className="w-5 h-5 text-[#E8955A]" />
                  </div>
                  {feat.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#E8955A15] text-[#E8955A] border border-[#E8955A33] font-mono">
                      {feat.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-white font-semibold mb-2 text-[15px]">{feat.title}</h3>
                <p className="text-[#555] text-sm leading-relaxed group-hover:text-[#666] transition-colors">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Command showcase */}
        <div className="mt-16 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] p-8 overflow-x-auto">
          <p className="text-xs text-[#444] font-mono mb-5 uppercase tracking-widest">Quick reference</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3 font-mono text-sm">
            {[
              ["/model llama-3.3-70b", "switch model"],
              ["/provider groq", "switch provider"],
              ["/search typescript generics", "web search"],
              ["!npm test", "run in shell"],
              ["@src/index.ts", "read file"],
              ["/clear", "clear history"],
              ["/system <prompt>", "set system prompt"],
              ["/status", "show active config"],
            ].map(([cmd, desc]) => (
              <div key={cmd} className="flex items-center gap-3">
                <span className="text-[#E8955A] text-xs whitespace-nowrap">{cmd}</span>
                <span className="text-[#333] text-xs truncate">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
