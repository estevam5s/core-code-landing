"use client";

import Link from "next/link";
import Image from "next/image";
import { GitFork } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#1e1e2e] bg-[#0a0a0f] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md overflow-hidden border border-[#E8955A33]">
                <Image src="/icon.svg" alt="CoreCode" width={28} height={28} />
              </div>
              <span className="font-bold text-white text-lg">CoreCode</span>
            </div>
            <p className="text-[#666] text-sm leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#666] hover:text-[#E8955A] transition-colors"
              >
                <GitFork className="w-4 h-4" />
                GitHub
              </a>
              <span className="text-[#333] text-xs px-2 py-0.5 rounded border border-[#333]">MIT License</span>
              <a
                href="https://www.npmjs.com/package/@estevamsl/corecode"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#333] text-xs px-2 py-0.5 rounded border border-[#333] hover:border-[#E8955A44] hover:text-[#E8955A] transition-colors font-mono"
              >
                npm
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.product}</h3>
            <ul className="space-y-3">
              {[
                { label: t.footer.links.docs, href: "/docs" },
                { label: t.footer.links.pricing, href: "/pricing" },
                { label: t.footer.links.providers, href: "/providers" },
                { label: t.footer.links.changelog, href: "#" },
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
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.providers}</h3>
            <ul className="space-y-3">
              {[
                { label: "Groq (Grátis)", href: "/providers" },
                { label: "OpenAI", href: "/providers" },
                { label: "Gemini", href: "/providers" },
                { label: "Anthropic", href: "/providers" },
                { label: "Ollama (Local)", href: "/providers" },
                { label: "Mock (Dev)", href: "/providers" },
              ].map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="text-sm text-[#666] hover:text-white transition-colors">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1e1e2e] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#444]">{t.footer.copyright}</p>
          <div className="flex items-center gap-1 text-xs text-[#444] font-mono">
            <span className="text-[#E8955A]">●</span>
            <span>{t.footer.builtWith}</span>
            <span className="text-[#E8955A]">CoreCode</span>
            <span className="ml-2 text-[#333]">· por Estevam Souza</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
