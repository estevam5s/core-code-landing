"use client";

import Link from "next/link";
import Image from "next/image";
import { GitFork, Package, Terminal, Puzzle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FlickeringGrid } from "@/components/ui/flickering-grid";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const FOOTER_LINKS: FooterColumn[] = [
  {
    title: "Produto",
    links: [
      { label: "Funcionalidades", href: "/#features" },
      { label: "Preços", href: "/pricing" },
      { label: "Providers", href: "/providers" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Comunidade", href: "/community" },
      { label: "Documentação", href: "/docs" },
      { label: "Instalar", href: "/#install" },
    ],
  },
  {
    title: "Links",
    links: [
      { label: "GitHub", href: "https://github.com/estevam5s/CoreCode", external: true },
      { label: "npm", href: "https://www.npmjs.com/package/@estevamsl/corecode", external: true },
      { label: "VS Code Extension", href: "https://marketplace.visualstudio.com/items?itemName=devnull-bootloader.corecode-vscode", external: true },
      { label: "Issues", href: "https://github.com/estevam5s/CoreCode/issues", external: true },
      { label: "Licença MIT", href: "https://github.com/estevam5s/CoreCode/blob/main/LICENSE", external: true },
    ],
  },
];

function useMediaQuery(query: string) {
  if (typeof window === "undefined") return false;
  return window.matchMedia(query).matches;
}

export function Footer() {
  const { t } = useLanguage();
  const isTablet = typeof window !== "undefined" && window.innerWidth <= 1024;

  return (
    <footer className="border-t border-[#1e1e2e] bg-[#0a0a0f] w-full pb-0 mt-20">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-start md:justify-between gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4 max-w-xs">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md overflow-hidden border border-[#E8955A33]">
              <Image src="/icon.svg" alt="CoreCode" width={32} height={32} />
            </div>
            <span className="font-bold text-white text-lg">CoreCode</span>
          </Link>
          <p className="text-sm text-[#555] leading-relaxed">
            {t.footer.description}
          </p>

          {/* Social links */}
          <div className="flex items-center gap-3 mt-1">
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-[#1e1e2e] flex items-center justify-center text-[#444] hover:text-white hover:border-[#2a2a3a] transition-all"
              aria-label="GitHub"
            >
              <GitFork className="w-4 h-4" />
            </a>
            <a
              href="https://www.npmjs.com/package/@estevamsl/corecode"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-[#1e1e2e] flex items-center justify-center text-[#444] hover:text-[#CB3837] hover:border-[#CB383733] transition-all"
              aria-label="npm"
            >
              <Package className="w-4 h-4" />
            </a>
            <a
              href="https://marketplace.visualstudio.com/items?itemName=devnull-bootloader.corecode-vscode"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-[#1e1e2e] flex items-center justify-center text-[#444] hover:text-[#7289DA] hover:border-[#7289DA33] transition-all"
              aria-label="VS Code Extension"
              title="CoreCode VS Code Extension"
            >
              <Puzzle className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-[#1e1e2e] flex items-center justify-center text-[#444] hover:text-[#1d9bf0] hover:border-[#1d9bf033] transition-all"
              aria-label="Twitter"
            >
              <Terminal className="w-4 h-4" />
            </a>
            <div className="ml-1 flex items-center gap-1 text-xs font-mono text-[#333] border border-[#1e1e2e] rounded-full px-2 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              v0.2.4
            </div>
          </div>

          {/* Badges */}
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] px-2 py-0.5 rounded border border-[#1e1e2e] text-[#444] font-mono">MIT License</span>
            <span className="text-[10px] px-2 py-0.5 rounded border border-[#1e1e2e] text-[#444] font-mono">Node 20+</span>
            <span className="text-[10px] px-2 py-0.5 rounded border border-[#E8955A22] text-[#E8955A] font-mono bg-[#E8955A08]">Open Source</span>
          </div>
        </div>

        {/* Links columns */}
        <div className="flex flex-col sm:flex-row gap-8 md:gap-16 lg:gap-20">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-1 text-sm text-[#555] hover:text-white transition-colors"
                    >
                      {link.label}
                      {link.external && (
                        <span className="text-[10px] text-[#333] group-hover:text-[#666] transition-colors">↗</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Install quick ref */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Instalar
            </h3>
            <div className="space-y-2">
              {[
                { label: "npm", cmd: "npm i -g @estevamsl/corecode" },
                { label: "curl", cmd: "curl -fsSL …install.sh | sh" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e1e2e] bg-[#0d0d14]"
                >
                  <Terminal className="w-3 h-3 text-[#E8955A] flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-[#444] font-mono">{c.label}</div>
                    <code className="text-[10px] text-[#666] font-mono">{c.cmd}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 border-t border-[#1a1a24] flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-[#333]">{t.footer.copyright}</p>
        <div className="flex items-center gap-1 text-xs text-[#333] font-mono">
          <span className="text-[#E8955A]">●</span>
          <span>{t.footer.builtWith}</span>
          <span className="text-[#E8955A] ml-1">CoreCode</span>
          <span className="ml-2">· por Estevam Souza</span>
        </div>
      </div>

      {/* FlickeringGrid banner */}
      <div className="w-full h-36 md:h-52 relative z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#0a0a0f] z-10 from-20%" />
        <div className="absolute inset-0">
          <FlickeringGrid
            text="CoreCode"
            fontSize={isTablet ? 60 : 90}
            fontWeight={700}
            className="h-full w-full"
            squareSize={2}
            gridGap={3}
            color="#E8955A"
            maxOpacity={0.25}
            flickerChance={0.08}
          />
        </div>
      </div>
    </footer>
  );
}
