import { Brain, Code2, Shuffle, Terminal, Wrench, GitFork } from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "Multi-Model AI",
    description:
      "Switch between Groq (llama-3.3-70b), OpenAI (GPT-4o), Gemini (Flash), Anthropic (Claude), and local Ollama models in real-time with /provider and /model.",
    badge: null,
  },
  {
    icon: Code2,
    title: "Code Agent",
    description:
      "Ask CoreCode to read your files, propose diffs, and apply changes. Works with glob patterns, understands your project structure, and shows colorized diffs before writing.",
    badge: "New",
  },
  {
    icon: Shuffle,
    title: "Zero Lock-in",
    description:
      "Your conversations, your keys, your data. CoreCode reads from .env, never phones home, never stores your API keys in the cloud. Switch providers in runtime with a single command.",
    badge: null,
  },
  {
    icon: Terminal,
    title: "100% Terminal",
    description:
      "No Electron app. No web dashboard. No browser required. CoreCode lives in your terminal, respects your workflow, and starts in under a second. Just npx or npm install -g.",
    badge: null,
  },
  {
    icon: Wrench,
    title: "Integrated Tools",
    description:
      "Bash tool for executing commands with confirmation. File reader with glob support. Web search via DuckDuckGo. All tools inject context directly into the conversation.",
    badge: "Beta",
  },
  {
    icon: GitFork,
    title: "Open Source",
    description:
      "MIT licensed. Fully auditable. No telemetry, no tracking, no analytics. Fork it, extend it, contribute back. The code you run is the code you read on GitHub.",
    badge: null,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything you need in your terminal
          </h2>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            CoreCode is purpose-built for developers who live in the terminal.
            No bloat. No distractions. Just your AI, your tools, your workflow.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="glass rounded-xl p-6 hover:border-[#E8955A44] transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#E8955A15] flex items-center justify-center group-hover:bg-[#E8955A22] transition-colors">
                    <Icon className="w-5 h-5 text-[#E8955A]" />
                  </div>
                  {feature.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#E8955A22] text-[#E8955A] border border-[#E8955A33]">
                      {feature.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
