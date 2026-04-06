import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExternalLink, Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Providers — CoreCode",
  description: "Detailed information about every AI provider supported by CoreCode: Groq, OpenAI, Gemini, Anthropic, Ollama, and more.",
};

const PROVIDERS = [
  {
    name: "Groq",
    tagline: "Fastest inference on the planet",
    description:
      "Groq uses custom LPU (Language Processing Unit) hardware to deliver inference speeds of 800+ tokens per second — 10–50x faster than GPU-based providers. Perfect for interactive coding sessions where latency matters.",
    badge: "FREE TIER",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    setup: [
      "Visit console.groq.com and create a free account",
      "Navigate to API Keys and create a new key",
      "Add GROQ_API_KEY=gsk_... to your .env file",
      'Run: corecode --provider groq',
    ],
    models: [
      { id: "llama-3.3-70b-versatile", desc: "Best quality, fast. Recommended default." },
      { id: "llama-3.1-8b-instant", desc: "Fastest. Great for simple tasks." },
      { id: "mixtral-8x7b-32768", desc: "32k context window. Good for long files." },
      { id: "gemma2-9b-it", desc: "Google's Gemma 2, instruction-tuned." },
      { id: "llama-3.2-90b-vision-preview", desc: "Vision-capable model." },
    ],
    example: `# Switch to Groq in the REPL
> /provider groq
 ● groq · llama-3.3-70b-versatile

> /model list
 ○ llama-3.3-70b-versatile
 ○ llama-3.1-8b-instant
 ○ mixtral-8x7b-32768`,
    apiUrl: "https://console.groq.com",
    envKey: "GROQ_API_KEY",
    color: "#f5a623",
  },
  {
    name: "OpenAI",
    tagline: "The gold standard for code",
    description:
      "OpenAI's GPT-4o and o3 reasoning models excel at complex code tasks, architecture decisions, and multi-step problem solving. The most widely used provider for production AI workflows.",
    badge: null,
    setup: [
      "Visit platform.openai.com and create an account",
      "Add a payment method (required for API access)",
      "Create an API key in the API keys section",
      "Add OPENAI_API_KEY=sk-proj-... to your .env file",
    ],
    models: [
      { id: "gpt-4o", desc: "Best quality GPT model. Excellent for code." },
      { id: "gpt-4o-mini", desc: "Faster and cheaper. Great for quick tasks." },
      { id: "o3-mini", desc: "Reasoning model. Excels at complex problems." },
      { id: "gpt-4-turbo", desc: "128k context. For large codebases." },
    ],
    example: `> /provider openai
 ● openai · gpt-4o

> explain the trade-offs between REST and GraphQL

 ● REST and GraphQL both solve API design...`,
    apiUrl: "https://platform.openai.com",
    envKey: "OPENAI_API_KEY",
    color: "#10a37f",
  },
  {
    name: "Gemini",
    tagline: "Google's multimodal powerhouse",
    description:
      "Google Gemini 2.0 Flash is one of the fastest and most cost-effective models available. Excellent context window (up to 1M tokens) makes it ideal for analyzing large codebases.",
    badge: null,
    setup: [
      "Visit aistudio.google.com and sign in with Google",
      "Click 'Get API key' and create a new key",
      "Add GEMINI_API_KEY=AIza... to your .env file",
      'Run: corecode --provider gemini',
    ],
    models: [
      { id: "gemini-2.0-flash-exp", desc: "Fastest Gemini. Best for daily use." },
      { id: "gemini-1.5-pro", desc: "2M token context. Analyze entire repos." },
      { id: "gemini-1.5-flash", desc: "Balanced speed and quality." },
    ],
    example: `> /provider gemini
 ● gemini · gemini-2.0-flash-exp

> @src/**/*.ts analyze this entire codebase

 ● I can see 47 TypeScript files. Here's my analysis...`,
    apiUrl: "https://aistudio.google.com",
    envKey: "GEMINI_API_KEY",
    color: "#4285f4",
  },
  {
    name: "Anthropic",
    tagline: "Best for reasoning and code review",
    description:
      "Claude 3.5 Sonnet from Anthropic consistently ranks at the top of coding benchmarks. Exceptional at understanding complex codebases, writing well-documented code, and multi-step reasoning.",
    badge: null,
    setup: [
      "Visit console.anthropic.com and create an account",
      "Navigate to API Keys and generate a key",
      "Add ANTHROPIC_API_KEY=sk-ant-... to your .env file",
      'Run: corecode --provider anthropic',
    ],
    models: [
      { id: "claude-3-5-sonnet-20241022", desc: "Best Anthropic model. Top coding performance." },
      { id: "claude-3-5-haiku-20241022", desc: "Fast and affordable Claude." },
      { id: "claude-3-opus-20240229", desc: "Most capable for complex reasoning." },
    ],
    example: `> /provider anthropic
 ● anthropic · claude-3-5-sonnet-20241022

> review this auth function for security issues

 ● I found 3 potential security concerns...`,
    apiUrl: "https://console.anthropic.com",
    envKey: "ANTHROPIC_API_KEY",
    color: "#cc9b7a",
  },
  {
    name: "Ollama",
    tagline: "100% local, zero cost, full privacy",
    description:
      "Ollama lets you run open-source models completely on your machine. No API key, no internet required, no data leaving your computer. Perfect for sensitive codebases or offline development.",
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    setup: [
      "Download Ollama from ollama.ai for your OS",
      "Run: ollama pull llama3.2 (or any model you want)",
      "Ollama runs on localhost:11434 automatically",
      "No API key needed — just run corecode --provider ollama",
    ],
    models: [
      { id: "llama3.2", desc: "Meta's latest 3B. Fast on Apple Silicon." },
      { id: "qwen2.5-coder:7b", desc: "Best local model for code." },
      { id: "codellama:13b", desc: "Code-specialized LLaMA." },
      { id: "deepseek-coder-v2", desc: "Excellent code quality." },
      { id: "phi4", desc: "Microsoft's 14B model. Punches above its size." },
    ],
    example: `# Pull a model first
$ ollama pull qwen2.5-coder:7b

> /provider ollama
 ● ollama · llama3.2

> /model qwen2.5-coder:7b
 ● qwen2.5-coder:7b`,
    apiUrl: "https://ollama.ai",
    envKey: null,
    color: "#ffffff",
  },
  {
    name: "Mock",
    tagline: "Zero-dependency testing provider",
    description:
      "The Mock provider generates deterministic responses without any API calls. Ideal for testing CoreCode integrations, CI/CD pipelines, or when you want to demo the UI without using real API keys.",
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    setup: [
      "No setup required — Mock is built-in",
      "Run: corecode --provider mock",
      "Or switch in REPL: /provider mock",
    ],
    models: [
      { id: "mock-instant", desc: "Instant responses. No delay." },
      { id: "mock-smart", desc: "Simulates realistic typing delay." },
    ],
    example: `> /provider mock
 ● mock · mock-instant

> hello world

 ● [Mock] This is a mock response to: "hello world"
   Provider: mock | Model: mock-instant`,
    apiUrl: null,
    envKey: null,
    color: "#666",
  },
];

export default function ProvidersPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <main className="pt-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
              Providers
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              All supported AI providers
            </h1>
            <p className="text-[#888] text-lg max-w-2xl mx-auto">
              Switch between providers with <code className="text-[#E8955A] font-mono text-sm">/provider &lt;name&gt;</code>.
              Your conversation history is preserved. No restart needed.
            </p>
          </div>

          {/* Provider cards */}
          <div className="space-y-8">
            {PROVIDERS.map((provider) => (
              <div
                key={provider.name}
                id={provider.name.toLowerCase()}
                className="border border-[#1e1e2e] rounded-xl overflow-hidden bg-[#111118]"
              >
                {/* Header */}
                <div className="flex items-start justify-between p-6 border-b border-[#1e1e2e]">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
                      style={{
                        backgroundColor: provider.color + "15",
                        border: `1px solid ${provider.color}25`,
                        color: provider.color,
                      }}
                    >
                      {provider.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-xl font-bold text-white">{provider.name}</h2>
                        {provider.badge && (
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${provider.badgeColor}`}>
                            {provider.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[#888] text-sm">{provider.tagline}</p>
                    </div>
                  </div>
                  {provider.apiUrl && (
                    <a
                      href={provider.apiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#555] hover:text-[#E8955A] transition-colors border border-[#1e1e2e] px-3 py-1.5 rounded-lg"
                    >
                      Get API key <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6 p-6">
                  {/* Left: description + setup */}
                  <div>
                    <p className="text-[#888] text-sm leading-relaxed mb-5">{provider.description}</p>

                    <h3 className="text-white font-semibold text-sm mb-3">Setup</h3>
                    <ol className="space-y-2">
                      {provider.setup.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-xs text-[#E8955A] font-mono mt-0.5 flex-shrink-0 w-4">{i + 1}.</span>
                          <span className="text-[#888] text-sm">{step}</span>
                        </li>
                      ))}
                    </ol>

                    {provider.envKey && (
                      <div className="mt-4 px-3 py-2 rounded-lg bg-[#0d0d14] border border-[#1e1e2e]">
                        <code className="text-xs font-mono text-[#E8955A]">{provider.envKey}</code>
                        <span className="text-xs text-[#555] font-mono">=your_key_here</span>
                      </div>
                    )}
                  </div>

                  {/* Right: models + example */}
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-3">Available models</h3>
                    <div className="space-y-2 mb-5">
                      {provider.models.map((model) => (
                        <div key={model.id} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#E8955A] flex-shrink-0 mt-0.5" />
                          <div>
                            <code className="text-xs font-mono text-[#a8a8b8]">{model.id}</code>
                            <span className="text-[#555] text-xs"> — {model.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-white font-semibold text-sm mb-2">Example</h3>
                    <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-3">
                      <pre className="text-xs font-mono text-[#a8a8b8] leading-relaxed overflow-x-auto whitespace-pre-wrap">
                        {provider.example}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* OpenAI-compatible note */}
          <div className="mt-8 border border-[#E8955A33] rounded-xl p-6 bg-[#E8955A05]">
            <h2 className="text-white font-bold text-lg mb-2">OpenAI-Compatible APIs</h2>
            <p className="text-[#888] text-sm leading-relaxed mb-4">
              CoreCode supports any API that follows the OpenAI chat completions format.
              This includes Azure OpenAI Service, Perplexity AI, Together AI, Fireworks AI, Anyscale,
              self-hosted vLLM, and more.
            </p>
            <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-3 font-mono text-xs text-[#a8a8b8]">
              {`# .env configuration for OpenAI-compatible APIs
OPENAI_BASE_URL=https://your-provider.com/v1
OPENAI_API_KEY=your_key_here

# In REPL:
> /provider openai-compatible
> /model your-model-name`}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
