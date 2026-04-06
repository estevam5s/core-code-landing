"use client";

import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";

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
    <section id={id} className="mb-14 scroll-mt-20">
      <h2 className="text-2xl font-bold text-white mb-4 pb-3 border-b border-[#1e1e2e]">{title}</h2>
      {children}
    </section>
  );
}

function SubSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mb-8 scroll-mt-24">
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
    <div className="flex items-start gap-4 py-2.5 border-b border-[#1e1e2e] last:border-0">
      <code className="text-[#E8955A] font-mono text-sm whitespace-nowrap min-w-52">{cmd}</code>
      <span className="text-[#888] text-sm">{desc}</span>
    </div>
  );
}

function EnvRow({ envKey, desc }: { envKey: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 px-4 py-3 border-b border-[#1e1e2e] last:border-0">
      <code className="text-[#E8955A] font-mono text-xs whitespace-nowrap min-w-52">{envKey}</code>
      <span className="text-[#888] text-sm">{desc}</span>
    </div>
  );
}

const COMMANDS_DATA = [
  { cmd: "/model", usage: "/model  |  /model <name>  |  /model list  |  /model list --all", key: "model" },
  { cmd: "/provider", usage: "/provider  |  /provider <name>  |  /provider list", key: "provider" },
  { cmd: "/add", usage: "/add <provider> <model>", key: "add" },
  { cmd: "/system", usage: "/system <prompt>  |  /system show", key: "system" },
  { cmd: "/history", usage: "/history  |  /history full", key: "history" },
  { cmd: "/clear", usage: "/clear", key: "clear" },
  { cmd: "/reset", usage: "/reset", key: "reset" },
  { cmd: "/compact", usage: "/compact", key: "compact" },
  { cmd: "/retry", usage: "/retry", key: "retry" },
  { cmd: "/copy", usage: "/copy", key: "copy" },
  { cmd: "/status", usage: "/status", key: "status" },
  { cmd: "/env", usage: "/env", key: "env" },
  { cmd: "/version", usage: "/version  |  -v", key: "version" },
  { cmd: "/tools", usage: "/tools", key: "tools" },
  { cmd: "/save", usage: "/save [filename]", key: "save" },
  { cmd: "/export", usage: "/export [filename]", key: "export" },
  { cmd: "/key", usage: "/key <provider> <api-key>", key: "key" },
  { cmd: "/help", usage: "/help", key: "help" },
  { cmd: "/exit", usage: "/exit  |  /quit", key: "exit" },
  { cmd: "/search", usage: "/search <query>", key: "search" },
] as const;

const ENV_VARS = [
  { key: "GROQ_API_KEY", descPt: "Chave da API Groq em console.groq.com", descEn: "Groq API key from console.groq.com" },
  { key: "OPENAI_API_KEY", descPt: "Chave da API OpenAI em platform.openai.com", descEn: "OpenAI API key from platform.openai.com" },
  { key: "OPENAI_BASE_URL", descPt: "URL base customizada para APIs compatíveis com OpenAI", descEn: "Custom base URL for OpenAI-compatible APIs" },
  { key: "ANTHROPIC_API_KEY", descPt: "Chave da API Anthropic em console.anthropic.com", descEn: "Anthropic API key from console.anthropic.com" },
  { key: "GEMINI_API_KEY", descPt: "Chave da API Google Gemini em aistudio.google.com", descEn: "Google Gemini API key from aistudio.google.com" },
  { key: "OLLAMA_BASE_URL", descPt: "URL base do Ollama (padrão: http://localhost:11434)", descEn: "Ollama base URL (default: http://localhost:11434)" },
  { key: "CORECODE_DEFAULT_PROVIDER", descPt: "Provedor padrão (groq, openai, gemini, anthropic, ollama, mock)", descEn: "Default provider (groq, openai, gemini, anthropic, ollama, mock)" },
  { key: "CORECODE_MODEL", descPt: "Modelo padrão para o provedor selecionado", descEn: "Default model name for the selected provider" },
  { key: "CORECODE_SYSTEM", descPt: "System prompt padrão (opcional)", descEn: "Default system prompt (optional)" },
];

export function DocsContent() {
  const { t, lang } = useLanguage();
  const d = t.docs;

  return (
    <main className="flex-1 min-w-0 max-w-3xl">
      {/* Page title */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
          {d.badge}
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">{d.title}</h1>
        <p className="text-[#888] text-lg">{d.subtitle}</p>
      </div>

      {/* Getting Started */}
      <Section id="installation" title={d.sections.gettingStarted}>
        <SubSection id="doc-installation" title={d.sections.installation}>
          <p className="text-[#888] mb-4 leading-relaxed">{d.sections.installDesc}</p>

          <p className="text-[#666] text-sm font-semibold mb-2">{d.sections.installNpm}</p>
          <CodeBlock code={`npm install -g @estevamsl/corecode`} />

          <p className="text-[#666] text-sm font-semibold mb-2 mt-4">{d.sections.installCurl}</p>
          <CodeBlock code={`curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh`} />

          <p className="text-[#666] text-sm font-semibold mb-2 mt-4">{d.sections.installVerify}</p>
          <CodeBlock code={`corecode --version\n# CoreCode v0.1.9`} />
        </SubSection>

        <SubSection id="doc-configuration" title={d.sections.configuration}>
          <p className="text-[#888] mb-4 leading-relaxed">
            {d.sections.configDesc} <InlineCode>.env</InlineCode> {d.sections.configDescEnd}
          </p>
          <CodeBlock code={`# .env file
GROQ_API_KEY=gsk_...
OPENAI_API_KEY=sk-proj-...
ANTHROPIC_API_KEY=sk-ant-...
GEMINI_API_KEY=AIza...

# Optional: default provider and model
CORECODE_DEFAULT_PROVIDER=groq
CORECODE_MODEL=llama-3.3-70b-versatile`} lang=".env" />
          <p className="text-[#888] text-sm mt-2">
            {d.sections.configFree}{" "}
            <a href="https://console.groq.com" className="text-[#E8955A] hover:underline" target="_blank" rel="noopener noreferrer">
              console.groq.com
            </a>{" "}
            — {d.sections.configFreeEnd}
          </p>
        </SubSection>

        <SubSection id="doc-first-run" title={d.sections.firstRun}>
          <p className="text-[#888] mb-4">
            {d.sections.firstRunDesc} <InlineCode>corecode</InlineCode> {d.sections.firstRunDescEnd}
          </p>
          <CodeBlock code={`$ corecode

 + Any model. Every tool. Zero limits. +

┌────────────────────────────────────────────────┐
│  Provider    Groq                              │
│  Model       llama-3.3-70b-versatile          │
│  Endpoint    https://api.groq.com/openai/v1   │
└────────────────────────────────────────────────┘

 ● cloud   Ready — type /help

> `} lang="shell" />
        </SubSection>

        <SubSection id="doc-quick-ref" title={d.sections.quickRef}>
          <div className="rounded-lg border border-[#1e1e2e] bg-[#111118] overflow-hidden">
            <CommandRow cmd="/help" desc={d.commands.help} />
            <CommandRow cmd="/model <name>" desc={d.commands.model} />
            <CommandRow cmd="/provider <name>" desc={d.commands.provider} />
            <CommandRow cmd="/status" desc={d.commands.status} />
            <CommandRow cmd="/clear" desc={d.commands.clear} />
            <CommandRow cmd="/exit" desc={d.commands.exit} />
            <CommandRow cmd="!<cmd>" desc={lang === "pt" ? "Executa um comando shell (com confirmação)" : "Execute a shell command (with confirmation)"} />
            <CommandRow cmd="/search <query>" desc={d.commands.search} />
            <CommandRow cmd="@<file>" desc={lang === "pt" ? "Lê um arquivo e adiciona ao contexto" : "Read a file and add to context"} />
          </div>
        </SubSection>
      </Section>

      {/* Providers */}
      <Section id="providers" title={d.sections.providers}>
        <p className="text-[#888] mb-6 leading-relaxed">
          {d.sections.providersDesc} <InlineCode>/provider &lt;name&gt;</InlineCode>. {d.sections.providersDescEnd}
        </p>

        <SubSection id="doc-groq" title={d.sections.groqTitle}>
          <p className="text-[#888] mb-3">{d.sections.groqDesc}</p>
          <CodeBlock code={`GROQ_API_KEY=gsk_your_key_here

# Start with Groq
corecode --provider groq --model llama-3.3-70b-versatile`} />
          <p className="text-[#888] text-sm">
            {lang === "pt" ? "Modelos disponíveis" : "Available models"}:{" "}
            <InlineCode>llama-3.3-70b-versatile</InlineCode>,{" "}
            <InlineCode>llama-3.1-8b-instant</InlineCode>,{" "}
            <InlineCode>mixtral-8x7b-32768</InlineCode>,{" "}
            <InlineCode>gemma2-9b-it</InlineCode>,{" "}
            <InlineCode>deepseek-r1-distill-llama-70b</InlineCode>
          </p>
        </SubSection>

        <SubSection id="doc-openai" title={d.sections.openaiTitle}>
          <CodeBlock code={`OPENAI_API_KEY=sk-proj-your_key_here

# Optional: custom base URL for OpenAI-compatible APIs
OPENAI_BASE_URL=https://api.openai.com/v1`} />
          <p className="text-[#888] text-sm">
            {lang === "pt" ? "Modelos disponíveis" : "Available models"}:{" "}
            <InlineCode>gpt-4o</InlineCode>, <InlineCode>gpt-4o-mini</InlineCode>,{" "}
            <InlineCode>o1</InlineCode>, <InlineCode>o3-mini</InlineCode>, <InlineCode>gpt-4-turbo</InlineCode>
          </p>
        </SubSection>

        <SubSection id="doc-gemini" title={d.sections.geminiTitle}>
          <p className="text-[#888] mb-3">{d.sections.geminiDesc}</p>
          <CodeBlock code={`GEMINI_API_KEY=AIza_your_key_here

corecode --provider gemini --model gemini-2.0-flash`} />
        </SubSection>

        <SubSection id="doc-anthropic" title={d.sections.anthropicTitle}>
          <p className="text-[#888] mb-3">{d.sections.anthropicDesc}</p>
          <CodeBlock code={`ANTHROPIC_API_KEY=sk-ant-your_key_here

corecode --provider anthropic --model claude-sonnet-4-6`} />
        </SubSection>

        <SubSection id="doc-ollama" title={d.sections.ollamaTitle}>
          <p className="text-[#888] mb-3">{d.sections.ollamaDesc}</p>
          <CodeBlock code={`# Install Ollama and pull a model
ollama pull llama3.2
ollama pull qwen2.5-coder:7b

# No API key needed — CoreCode connects to localhost:11434
corecode --provider ollama --model llama3.2`} />
        </SubSection>

        <SubSection id="doc-compatible" title={d.sections.openaiCompatTitle}>
          <p className="text-[#888] mb-3">{d.sections.openaiCompatDesc}</p>
          <CodeBlock code={`OPENAI_BASE_URL=https://openrouter.ai/api/v1
OPENAI_API_KEY=your_openrouter_key

corecode --provider openai-compatible --model meta-llama/llama-3-70b`} />
        </SubSection>
      </Section>

      {/* Commands */}
      <Section id="commands" title={d.sections.commands}>
        <p className="text-[#888] mb-6">{d.sections.commandsDesc}</p>

        <div className="space-y-4">
          {COMMANDS_DATA.map((item) => (
            <div key={item.cmd} className="border border-[#1e1e2e] rounded-lg p-4 bg-[#111118]">
              <div className="flex items-center gap-3 mb-2">
                <code className="text-[#E8955A] font-mono font-bold">{item.cmd}</code>
              </div>
              <code className="text-xs text-[#555] font-mono block mb-2">{item.usage}</code>
              <p className="text-[#888] text-sm">{(d.commands as Record<string, string>)[item.key]}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Code Agent */}
      <Section id="code-agent" title={d.sections.codeAgent}>
        <p className="text-[#888] mb-6 leading-relaxed">{d.sections.codeAgentDesc}</p>

        <SubSection id="doc-file-reading" title={d.sections.readingFiles}>
          <p className="text-[#888] mb-3">
            {d.sections.readingFilesDesc} <InlineCode>@</InlineCode> {d.sections.readingFilesDescEnd}
          </p>
          <CodeBlock code={`> @src/index.ts explain what this file does

> analyze the package.json and suggest improvements

> @src/**/*.ts find all TODO comments`} lang="shell" />
        </SubSection>

        <SubSection id="doc-diff-apply" title={d.sections.applyingDiffs}>
          <p className="text-[#888] mb-3">
            {d.sections.applyingDiffsDesc} <InlineCode>// FILE: path/to/file</InlineCode>. {d.sections.applyingDiffsDescEnd}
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

        <SubSection id="doc-bash-tool" title={d.sections.bashTool}>
          <p className="text-[#888] mb-3">
            {d.sections.bashToolDesc} <InlineCode>!</InlineCode> {d.sections.bashToolDescEnd}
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
      <Section id="tools" title={d.sections.tools}>
        <SubSection id="doc-file-tool" title={lang === "pt" ? "Ferramenta de Arquivo" : "File Tool"}>
          <p className="text-[#888] mb-3">
            {lang === "pt"
              ? "Leia arquivos e injete-os no contexto da IA. Suporta padrões glob e limita o tamanho do arquivo a 100KB."
              : "Read files and inject them into the AI context. Supports glob patterns and limits file size to 100KB."}
          </p>
          <CodeBlock code={`> @src/components/Button.tsx

> @src/**/*.test.ts  # reads all test files

> Read the contents of src/config.ts and explain the options`} />
        </SubSection>

        <SubSection id="doc-web-search" title={d.sections.webSearch}>
          <p className="text-[#888] mb-3">{d.sections.webSearchDesc}</p>
          <CodeBlock code={`> /search TypeScript 5.5 new features

 ● Searching: "TypeScript 5.5 new features"...
 ● Found 3 results:

  1. TypeScript 5.5 Release Notes — microsoft.github.io
     Inferred type predicates, control flow narrowing improvements...

  2. What's new in TypeScript 5.5 — dev.to
     ...`} />
        </SubSection>
      </Section>

      {/* Advanced */}
      <Section id="advanced" title={d.sections.advanced}>
        <p className="text-[#888] mb-6 leading-relaxed">{d.sections.advancedDesc}</p>

        <SubSection id="doc-session-mgmt" title={d.sections.sessionMgmt}>
          <p className="text-[#888] mb-3">{d.sections.sessionMgmtDesc}</p>
          <CodeBlock code={`# Save the current conversation
/save my-session.md

# Compact long history into a summary
/compact

# Retry the last message
/retry

# Copy last AI response to clipboard
/copy`} />
        </SubSection>

        <SubSection id="doc-export" title={d.sections.exportImport}>
          <p className="text-[#888] mb-3">{d.sections.exportImportDesc}</p>
          <CodeBlock code={`/export session-2026-04-06.md
# Saved to: session-2026-04-06.md`} />
        </SubSection>

        <SubSection id="doc-custom-models" title={d.sections.customModels}>
          <p className="text-[#888] mb-3">{d.sections.customModelsDesc}</p>
          <CodeBlock code={`# Register a custom fine-tuned model
/add openai ft:gpt-4o-2024-08-06:my-org:my-model:abc123

# Now use it
/model ft:gpt-4o-2024-08-06:my-org:my-model:abc123`} />
        </SubSection>

        <SubSection id="doc-runtime-keys" title={d.sections.runtimeKeys}>
          <p className="text-[#888] mb-3">{d.sections.runtimeKeysDesc}</p>
          <CodeBlock code={`# Set a key without editing .env
/key groq gsk_your_new_key

# Switch provider using the new key
/provider groq`} />
        </SubSection>
      </Section>

      {/* Configuration */}
      <Section id="configuration" title={d.sections.configSection}>
        <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden">
          {ENV_VARS.map((item) => (
            <EnvRow
              key={item.key}
              envKey={item.key}
              desc={lang === "pt" ? item.descPt : item.descEn}
            />
          ))}
        </div>
      </Section>
    </main>
  );
}
