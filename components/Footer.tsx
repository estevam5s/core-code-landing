import Link from "next/link";
import { Terminal, GitFork } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#1e1e2e] bg-[#0a0a0f] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md bg-[#E8955A] flex items-center justify-center">
                <Terminal className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white text-lg">CoreCode</span>
            </div>
            <p className="text-[#666] text-sm leading-relaxed max-w-xs">
              A multi-model AI CLI for developers. Use any AI provider from your terminal.
              No GUI, no Electron, no lock-in.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://github.com/estevam5s/CoreCode.git"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#666] hover:text-[#E8955A] transition-colors"
              >
                <GitFork className="w-4 h-4" />
                GitHub
              </a>
              <span className="text-[#333] text-xs px-2 py-0.5 rounded border border-[#333]">MIT License</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-3">
              {[
                { label: "Docs", href: "/docs" },
                { label: "Pricing", href: "/pricing" },
                { label: "Providers", href: "/providers" },
                { label: "Changelog", href: "#" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#666] hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Providers */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Providers</h3>
            <ul className="space-y-3">
              {["Groq (Free)", "OpenAI", "Gemini", "Anthropic", "Ollama (Local)", "Mock (Dev)"].map((p) => (
                <li key={p}>
                  <Link href="/providers" className="text-sm text-[#666] hover:text-white transition-colors">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1e1e2e] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#444]">
            © 2026 CoreCode. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[#444] font-mono">
            <span className="text-[#E8955A]">●</span>
            <span>built with</span>
            <span className="text-[#E8955A]">CoreCode</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
