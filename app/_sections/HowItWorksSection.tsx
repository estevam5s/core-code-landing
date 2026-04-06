import { MiniTerminal } from "@/components/Terminal";

const STEPS = [
  {
    number: "01",
    title: "Install in one command",
    description:
      "A single curl command installs CoreCode globally. Works on macOS, Linux, and WSL. Node 20+ required. Or use npx for zero-install usage.",
    terminal: [
      "$ curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh",
      "",
      "  Installing CoreCode...",
      "  npm install -g @corecode/cli",
      "",
      "  CoreCode installed! Run: corecode",
    ],
    highlightLine: 0,
  },
  {
    number: "02",
    title: "Pick your AI provider",
    description:
      "Run corecode and the setup wizard guides you through choosing a provider and entering your API key. Groq is free and requires no credit card — perfect for getting started.",
    terminal: [
      "$ corecode",
      "",
      " + Any model. Every tool. Zero limits. +",
      "",
      " ┌─────────────────────────────────┐",
      " │  Provider  Groq                 │",
      " │  Model     llama-3.3-70b        │",
      " └─────────────────────────────────┘",
      "",
      " ● cloud   Ready — type /help",
    ],
    highlightLine: 2,
  },
  {
    number: "03",
    title: "Code with any model",
    description:
      "Ask questions, get code, switch models on the fly. Use /model to change the AI model, /provider to switch providers, or !command to run shell commands with AI context.",
    terminal: [
      "> write a React hook for debounce",
      "",
      " ● Here's a custom useDebounce hook:",
      "",
      "   function useDebounce<T>(value: T, delay: number) {",
      "     const [debounced, setDebounced] = useState(value);",
      "     ...",
      "   }",
      "",
      "> /model gpt-4o",
      " ● gpt-4o",
    ],
    highlightLine: 9,
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
            How it works
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            From install to insight in 60 seconds
          </h2>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            No account required. No OAuth dance. No dashboard to navigate.
            Just install and start coding with AI.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-16">
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-last" : ""}`}
            >
              {/* Text */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl font-bold text-[#E8955A22] font-mono">{step.number}</span>
                  <div className="h-px flex-1 bg-[#1e1e2e]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-[#888] leading-relaxed">{step.description}</p>
              </div>

              {/* Terminal */}
              <MiniTerminal
                lines={step.terminal}
                highlightLine={step.highlightLine}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
