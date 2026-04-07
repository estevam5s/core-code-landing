"use client";

import Link from "next/link";
import Image from "next/image";
import { GitFork, Package, Terminal, Puzzle, X, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { CopyButton } from "@/components/CopyButton";

const FOOTER_COLS = [
  {
    title: "Produto",
    titleEn: "Product",
    links: [
      { label: "Funcionalidades", labelEn: "Features", href: "/#features" },
      { label: "Preços", labelEn: "Pricing", href: "/pricing" },
      { label: "Providers", labelEn: "Providers", href: "/providers" },
      { label: "Changelog", labelEn: "Changelog", href: "/changelog" },
      { label: "VS Code Extension", labelEn: "VS Code Extension", href: "https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode", external: true },
    ],
  },
  {
    title: "Recursos",
    titleEn: "Resources",
    links: [
      { label: "Blog", labelEn: "Blog", href: "/blog" },
      { label: "Comunidade", labelEn: "Community", href: "/community" },
      { label: "Documentação", labelEn: "Docs", href: "/docs" },
      { label: "Instalar", labelEn: "Install", href: "/#install" },
    ],
  },
  {
    title: "Links",
    titleEn: "Links",
    links: [
      { label: "GitHub", labelEn: "GitHub", href: "https://github.com/estevam5s/CoreCode", external: true },
      { label: "npm Package", labelEn: "npm Package", href: "https://www.npmjs.com/package/@estevamsl/corecode", external: true },
      { label: "Issues", labelEn: "Issues", href: "https://github.com/estevam5s/CoreCode/issues", external: true },
      { label: "Licença MIT", labelEn: "MIT License", href: "https://github.com/estevam5s/CoreCode/blob/main/LICENSE", external: true },
    ],
  },
];

const INSTALL_CMDS = [
  { label: "npm", cmd: "npm i -g @estevamsl/corecode" },
  { label: "curl", cmd: "curl -fsSL …install.sh | sh" },
];

export function Footer() {
  const { t, lang } = useLanguage();
  const isTablet = typeof window !== "undefined" && window.innerWidth <= 1024;

  return (
    <footer className="border-t border-[#1e1e2e] bg-[#07070c] w-full">
      {/* ── Main content ──────────────────────────────────────────── */}
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column (2 cols wide) */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E8955A22] group-hover:border-[#E8955A44] transition-colors">
                <Image src="/corecode-cli.png" alt="CoreCode" width={36} height={36} className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-white text-[17px]">CoreCode</span>
            </Link>

            <p className="text-sm text-[#555] leading-relaxed max-w-xs">
              {t.footer.description}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {[
                {
                  href: "https://github.com/estevam5s/CoreCode",
                  icon: GitFork,
                  label: "GitHub",
                  hoverColor: "hover:text-white hover:border-[#2a2a3a]",
                },
                {
                  href: "https://www.npmjs.com/package/@estevamsl/corecode",
                  icon: Package,
                  label: "npm",
                  hoverColor: "hover:text-[#CB3837] hover:border-[#CB383722]",
                },
                {
                  href: "https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode",
                  icon: Puzzle,
                  label: "VS Code",
                  hoverColor: "hover:text-[#7289DA] hover:border-[#7289DA22]",
                },
                {
                  href: "https://x.com",
                  icon: X,
                  label: "Twitter",
                  hoverColor: "hover:text-[#1d9bf0] hover:border-[#1d9bf022]",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-8 h-8 rounded-lg border border-[#1e1e2e] flex items-center justify-center text-[#444] transition-all ${s.hoverColor}`}
                >
                  <s.icon className="w-3.5 h-3.5" />
                </a>
              ))}

              {/* Version badge */}
              <div className="ml-1 flex items-center gap-1.5 text-xs font-mono text-[#333] border border-[#1e1e2e] rounded-full px-2.5 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                v0.2.6
              </div>
            </div>

            {/* Tech badges */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { label: "MIT License", accent: false },
                { label: "Node 20+", accent: false },
                { label: "Open Source", accent: true },
              ].map((b) => (
                <span
                  key={b.label}
                  className={`text-[10px] px-2 py-0.5 rounded border font-mono ${
                    b.accent
                      ? "border-[#E8955A22] text-[#E8955A] bg-[#E8955A08]"
                      : "border-[#1e1e2e] text-[#444]"
                  }`}
                >
                  {b.label}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => {
            const title = lang === "en" ? col.titleEn : col.title;
            return (
              <div key={col.title}>
                <h4 className="text-label text-white mb-5">{title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => {
                    const label = lang === "en" ? link.labelEn : link.label;
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="group flex items-center gap-1 text-sm text-[#555] hover:text-white transition-colors"
                        >
                          {label}
                          {link.external && (
                            <ExternalLink className="w-3 h-3 text-[#333] group-hover:text-[#555] transition-colors" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Install quick ref */}
        <div className="mt-10 pt-8 border-t border-[#1a1a24]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-label text-[#444] mb-3">
                {lang === "en" ? "Quick install" : "Instalar rapidamente"}
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                {INSTALL_CMDS.map((c) => (
                  <div
                    key={c.label}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] group hover:border-[#E8955A22] transition-colors"
                  >
                    <Terminal className="w-3 h-3 text-[#E8955A] flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] text-[#444] font-mono">{c.label}</div>
                      <code className="text-[10px] text-[#666] font-mono truncate block max-w-[200px]">{c.cmd}</code>
                    </div>
                    <CopyButton text={c.cmd} />
                  </div>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <p className="text-xs text-[#333]">{t.footer.copyright}</p>
          </div>
        </div>
      </div>

      {/* ── Copyright bar ─────────────────────────────────────────── */}
      <div className="border-t border-[#1a1a24]">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[#333] font-mono">
            <span className="text-[#E8955A]">●</span>
            <span>{t.footer.builtWith}</span>
            <span className="text-[#E8955A] ml-0.5">CoreCode</span>
            <span className="opacity-40 mx-1">·</span>
            <span>Estevam Souza</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/docs" className="text-xs text-[#333] hover:text-[#555] transition-colors">Docs</Link>
            <Link href="/pricing" className="text-xs text-[#333] hover:text-[#555] transition-colors">Pricing</Link>
            <a href="https://github.com/estevam5s/CoreCode/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="text-xs text-[#333] hover:text-[#555] transition-colors">License</a>
          </div>
        </div>
      </div>

      {/* ── FlickeringGrid banner ──────────────────────────────────── */}
      <div className="w-full h-32 md:h-48 relative z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#07070c] z-10 from-30%" />
        <div className="absolute inset-0">
          <FlickeringGrid
            text="CoreCode"
            fontSize={isTablet ? 56 : 84}
            fontWeight={700}
            className="h-full w-full"
            squareSize={2}
            gridGap={3}
            color="#E8955A"
            maxOpacity={0.2}
            flickerChance={0.07}
          />
        </div>
      </div>
    </footer>
  );
}
