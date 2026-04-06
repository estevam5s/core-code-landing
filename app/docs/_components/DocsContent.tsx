import { CopyButton } from "@/components/CopyButton";

function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  return (
    <div className="relative rounded-lg border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden my-4">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#1e1e2e] bg-[#111118]">
        <span className="text-xs text-[#444] font-mono">{lang}</span>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-[#a8a8b8] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-12 scroll-mt-20">
      <h2 className="text-2xl font-bold text-white mb-4 pb-3 border-b border-[#1e1e2e]">{title}</h2>
      {children}
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>
      {children}
    </div>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="text-[#E8955A] bg-[#E8955A0a] px-1.5 py-0.5 rounded text-sm font-mono">
      {children}
    </code>
  );
}

function CommandRow({ cmd, desc }: { cmd: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 py-2 border-b border-[#1e1e2e] last:border-0">
      <code className="text-[#E8955A] font-mono text-sm whitespace-nowrap min-w-48">{cmd}</code>
      <span className="text-[#888] text-sm">{desc}</span>
    </div>
  );
}

export function DocsContent() {
  return (
    <main className="flex-1 min-w-0 max-w-3xl">
      {/* Page title */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
          Documentation
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">CoreCode Docs</h1>
        <p className="text-[#888] text-lg">
          Complete reference for the CoreCode AI CLI. Learn everything from installation to advanced agent usage.
        </p>
      </div>

      {/* Getting Started */}
      <Section id="installation" title="Getting Started">
        <SubSection title="Installation">
          <p className="text-[#888] mb-4 leading-relaxed">
            Install CoreCode globally with npm or use it without installation via npx.
            Node.js 20 or higher is required.
          </p>
          <CodeBlock code={`# Install globally (recommended)
curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh

# Or via npm
npm install -g @corecode/cli

# Or zero-install with npx
npx @corecode/cli`} />
        </SubSection>

        <SubSection title="Configuration">
          <p className="text-[#888] mb-4 leading-relaxed">
            CoreCode reads API keys from environment variables or a <InlineCode>.env</InlineCode> file in your working directory.
            Create a <InlineCode>.env</InlineCode> file with the keys for the providers you want to use:
          </p>
          <CodeBlock code={`# .env file
GROQ_API_KEY=gsk_...
OPENAI_API_KEY=sk-proj-...
ANTHROPIC_API_KEY=sk-ant-...
GEMINI_API_KEY=AIza...

# Optional: default provider and model
CORECODE_PROVIDER=groq
CORECODE_MODEL=llama-3.3-70b-versatile`} lang=".env" />
          <p className="text-[#888] text-sm mt-2">
            Get a free Groq API key at <a href="https://console.groq.com" className="text-[#E8955A] hover:underline" target="_blank" rel="noopener noreferrer">console.groq.com</a>. No credit card required.
          </p>
        </SubSection>

        <SubSection title="First Run">
          <p className="text-[#888] mb-4">Run <InlineCode>corecode</InlineCode> in your terminal to start the interactive REPL:</p>
          <CodeBlock code={`$ corecode

 + Any model. Every tool. Zero limits. +

┌──────────────────────────────────────┐
│  Provider  Groq                      │
│  Model     llama-3.3-70b-versatile   │
│  Endpoint  https://api.groq.com      │
└──────────────────────────────────────┘

 ● cloud   Ready — type /help

> `} lang="shell" />
        </SubSection>

        <SubSection title="Quick Reference">
          <div className="rounded-lg border border-[#1e1e2e] bg-[#111118] overflow-hidden">
            <CommandRow cmd="/help" desc="Show all available commands" />
            <CommandRow cmd="/model <name>" desc="Switch to a different AI model" />
            <CommandRow cmd="/provider <name>" desc="Switch provider (groq, openai, gemini, anthropic, ollama)" />
            <CommandRow cmd="/status" desc="Show current provider, model, and history count" />
            <CommandRow cmd="/clear" desc="Clear conversation history" />
            <CommandRow cmd="/exit" desc="Exit CoreCode" />
            <CommandRow cmd="!<cmd>" desc="Execute a shell command (with confirmation)" />
            <CommandRow cmd="/search <query>" desc="Search the web via DuckDuckGo" />
            <CommandRow cmd="@<file>" desc="Read a file and add to context" />
          </div>
        </SubSection>
      </Section>

      {/* Providers */}
      <Section id="providers" title="Providers">
        <p className="text-[#888] mb-6 leading-relaxed">
          CoreCode supports multiple AI providers. Switch between them at any time with <InlineCode>/provider &lt;name&gt;</InlineCode>.
          Your conversation history is preserved across switches.
        </p>

        <SubSection title="Groq (Recommended for free usage)">
          <p className="text-[#888] mb-3">
            Groq offers the fastest inference available — up to 800 tokens/sec on llama-3.3-70b.
            Free tier with generous rate limits. No credit card required.
          </p>
          <CodeBlock code={`GROQ_API_KEY=gsk_your_key_here

# Start with Groq
corecode --provider groq --model llama-3.3-70b-versatile`} />
          <p className="text-[#888] text-sm">Available models: <InlineCode>llama-3.3-70b-versatile</InlineCode>, <InlineCode>llama-3.1-8b-instant</InlineCode>, <InlineCode>mixtral-8x7b-32768</InlineCode>, <InlineCode>gemma2-9b-it</InlineCode></p>
        </SubSection>

        <SubSection title="OpenAI">
          <CodeBlock code={`OPENAI_API_KEY=sk-proj-your_key_here

# Optional: custom base URL for OpenAI-compatible APIs
OPENAI_BASE_URL=https://api.openai.com/v1`} />
          <p className="text-[#888] text-sm">Available models: <InlineCode>gpt-4o</InlineCode>, <InlineCode>gpt-4o-mini</InlineCode>, <InlineCode>o3-mini</InlineCode>, <InlineCode>gpt-4-turbo</InlineCode></p>
        </SubSection>

        <SubSection title="Ollama (100% local)">
          <p className="text-[#888] mb-3">
            Run models completely locally. Install Ollama from <a href="https://ollama.ai" className="text-[#E8955A] hover:underline" target="_blank" rel="noopener noreferrer">ollama.ai</a>, pull a model, and connect.
          </p>
          <CodeBlock code={`# Install Ollama and pull a model
ollama pull llama3.2
ollama pull qwen2.5-coder:7b

# No API key needed — CoreCode connects to localhost:11434
corecode --provider ollama --model llama3.2`} />
        </SubSection>
      </Section>

      {/* Commands */}
      <Section id="commands" title="Commands Reference">
        <p className="text-[#888] mb-6">All slash commands available in the CoreCode REPL:</p>

        <div className="space-y-6">
          {[
            { cmd: "/model", usage: "/model  |  /model <name>  |  /model list  |  /model list --all", desc: "Show or change the active model. Use --all to fetch the full model list from the API." },
            { cmd: "/provider", usage: "/provider  |  /provider <name>  |  /provider list", desc: "Show or change the active provider. Available: groq, openai, gemini, anthropic, ollama, openai-compatible, mock." },
            { cmd: "/add", usage: "/add <provider> <model>", desc: "Register a custom model for a provider. Useful for fine-tuned models or custom deployments." },
            { cmd: "/system", usage: "/system <prompt>  |  /system show", desc: "Set a custom system prompt that applies to all subsequent messages in the session." },
            { cmd: "/history", usage: "/history", desc: "Show the conversation history (last 40 messages). Truncated at 120 chars per message." },
            { cmd: "/clear", usage: "/clear", desc: "Clear the conversation history. The AI starts fresh after this command." },
            { cmd: "/status", usage: "/status", desc: "Display the current provider, model, history count, and system prompt." },
            { cmd: "/help", usage: "/help", desc: "Show the help menu with all available commands and providers." },
          ].map((item) => (
            <div key={item.cmd} className="border border-[#1e1e2e] rounded-lg p-4 bg-[#111118]">
              <div className="flex items-center gap-3 mb-2">
                <code className="text-[#E8955A] font-mono font-bold">{item.cmd}</code>
              </div>
              <code className="text-xs text-[#555] font-mono block mb-2">{item.usage}</code>
              <p className="text-[#888] text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Code Agent */}
      <Section id="code-agent" title="Code Agent">
        <p className="text-[#888] mb-6 leading-relaxed">
          The CoreCode code agent can read your project files, understand context, propose code changes as diffs,
          and apply them with your approval.
        </p>

        <SubSection title="Reading files">
          <p className="text-[#888] mb-3">
            Prefix a filename with <InlineCode>@</InlineCode> to read it into context, or mention a file naturally and CoreCode will detect it:
          </p>
          <CodeBlock code={`> @src/index.ts explain what this file does

> analyze the package.json and suggest improvements

> @src/**/*.ts find all TODO comments`} lang="shell" />
        </SubSection>

        <SubSection title="Applying diffs">
          <p className="text-[#888] mb-3">
            When the AI proposes code changes, it marks them with <InlineCode>// FILE: path/to/file</InlineCode>.
            CoreCode shows you a colorized diff and asks for confirmation before writing:
          </p>
          <CodeBlock code={`> refactor the auth function in src/auth.ts to use async/await

 ● Here's the refactored version:

// FILE: src/auth.ts
- async function login(user, pass) {
-   return new Promise((resolve) => { ... });
- }
+ async function login(user: string, pass: string): Promise<User> {
+   const result = await authService.verify(user, pass);
+   return result;
+ }

Apply this diff? [y/N] y
 ● Written: src/auth.ts`} />
        </SubSection>

        <SubSection title="Bash tool">
          <p className="text-[#888] mb-3">
            Prefix a command with <InlineCode>!</InlineCode> to execute it in the terminal.
            CoreCode always asks for confirmation before running:
          </p>
          <CodeBlock code={`> !npm test
 ● Execute: npm test ? [y/N] y
 ● Running...

  PASS src/auth.test.ts
  PASS src/utils.test.ts
  Tests: 42 passed, 0 failed`} />
        </SubSection>
      </Section>

      {/* Tools */}
      <Section id="tools" title="Tools">
        <SubSection title="File Tool">
          <p className="text-[#888] mb-3">Read files and inject them into the AI context. Supports glob patterns and limits file size to 100KB.</p>
          <CodeBlock code={`> @src/components/Button.tsx

> @src/**/*.test.ts  # reads all test files

> Read the contents of src/config.ts and explain the options`} />
        </SubSection>

        <SubSection title="Web Search">
          <p className="text-[#888] mb-3">
            Search the web using DuckDuckGo. Results (top 3) are injected into the conversation context.
          </p>
          <CodeBlock code={`> /search TypeScript 5.5 new features

 ● Searching: "TypeScript 5.5 new features"...
 ● Found 3 results:

  1. TypeScript 5.5 Release Notes — microsoft.github.io
     Inferred type predicates, control flow narrowing improvements...

  2. What's new in TypeScript 5.5 — dev.to
     ...`} />
        </SubSection>
      </Section>

      {/* Config reference */}
      <Section id="configuration" title="Configuration (.env Reference)">
        <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden">
          {[
            { key: "GROQ_API_KEY", desc: "Groq API key from console.groq.com" },
            { key: "OPENAI_API_KEY", desc: "OpenAI API key from platform.openai.com" },
            { key: "OPENAI_BASE_URL", desc: "Custom base URL for OpenAI-compatible APIs" },
            { key: "ANTHROPIC_API_KEY", desc: "Anthropic API key from console.anthropic.com" },
            { key: "GEMINI_API_KEY", desc: "Google Gemini API key from aistudio.google.com" },
            { key: "CORECODE_PROVIDER", desc: "Default provider (groq, openai, gemini, anthropic, ollama, mock)" },
            { key: "CORECODE_MODEL", desc: "Default model name for the selected provider" },
            { key: "CORECODE_SYSTEM", desc: "Default system prompt (optional)" },
          ].map((item) => (
            <div key={item.key} className="flex items-start gap-4 px-4 py-3 border-b border-[#1e1e2e] last:border-0">
              <code className="text-[#E8955A] font-mono text-xs whitespace-nowrap min-w-52">{item.key}</code>
              <span className="text-[#888] text-sm">{item.desc}</span>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
