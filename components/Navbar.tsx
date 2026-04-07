"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, GitFork, Puzzle, ChevronDown, Star, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { LanguageToggle } from "./LanguageToggle";

const NAV_ITEMS = [
  {
    label: "Produto",
    labelEn: "Product",
    children: [
      { label: "Funcionalidades", labelEn: "Features", href: "/#features" },
      { label: "Providers de IA", labelEn: "AI Providers", href: "/providers" },
      { label: "VS Code Extension", labelEn: "VS Code Extension", href: "https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode", external: true },
      { label: "Changelog", labelEn: "Changelog", href: "/changelog" },
    ],
  },
  { label: "Docs", labelEn: "Docs", href: "/docs" },
  { label: "Preços", labelEn: "Pricing", href: "/pricing" },
  { label: "Blog", labelEn: "Blog", href: "/blog" },
  { label: "Comunidade", labelEn: "Community", href: "/community" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { t, lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!openDropdown) return;
    const handler = () => setOpenDropdown(null);
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, [openDropdown]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "nav-blur border-b border-[#1e1e2e] shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-14 min-[1100px]:h-[70px]">

            {/* ── Logo ────────────────────────────────────────────── */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#E8955A22] group-hover:border-[#E8955A44] transition-colors flex-shrink-0">
                <Image src="/corecode-cli.png" alt="CoreCode" width={32} height={32} className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-white text-[17px] tracking-tight group-hover:text-[#E8955A] transition-colors">
                CoreCode
              </span>
            </Link>

            {/* ── Desktop nav ──────────────────────────────────────── */}
            <nav className="hidden min-[1100px]:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const label = lang === "en" ? item.labelEn : item.label;

                if (item.children) {
                  return (
                    <div key={item.label} className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDropdown(openDropdown === item.label ? null : item.label);
                        }}
                        className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-[#999] hover:text-white hover:bg-white/5 transition-all font-medium"
                      >
                        {label}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
                        />
                      </button>

                      {openDropdown === item.label && (
                        <div
                          className="absolute top-full left-0 mt-1.5 w-56 rounded-xl border border-[#1e1e2e] bg-[#111118]/95 backdrop-blur-xl shadow-2xl shadow-black/50 p-1.5 z-50"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.children.map((child) => {
                            const childLabel = lang === "en" ? child.labelEn : child.label;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                target={child.external ? "_blank" : undefined}
                                rel={child.external ? "noopener noreferrer" : undefined}
                                onClick={() => setOpenDropdown(null)}
                                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-[#888] hover:text-white hover:bg-white/6 transition-all"
                              >
                                {childLabel}
                                {child.external && <span className="text-[10px] text-[#444]">↗</span>}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href!}
                    className="px-3 py-2 rounded-lg text-sm text-[#999] hover:text-white hover:bg-white/5 transition-all font-medium"
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* ── Desktop actions ───────────────────────────────────── */}
            <div className="hidden min-[1100px]:flex items-center gap-3">
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1e1e2e] bg-transparent text-[#666] hover:text-white hover:border-[#2a2a3a] text-xs font-mono transition-all"
              >
                <Star className="w-3 h-3" />
                GitHub
              </a>
              <LanguageToggle />
              {/* Theme toggle */}
              <button
                aria-label="Toggle theme"
                onClick={toggleTheme}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#1e1e2e] text-[#666] hover:text-[#E8955A] hover:border-[#E8955A33] transition-all"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-sm px-5 py-2.5 shadow-lg shadow-[#E8955A22]"
              >
                {t.nav.getStarted}
              </a>
            </div>

            {/* ── Mobile toggle ────────────────────────────────────── */}
            <div className="min-[1100px]:hidden flex items-center gap-2">
              <LanguageToggle />
              {/* Theme toggle */}
              <button
                aria-label="Toggle theme"
                onClick={toggleTheme}
                className="p-2 rounded-lg text-[#888] hover:text-[#E8955A] hover:bg-white/6 transition-all"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                aria-label="Toggle menu"
                className="p-2 rounded-lg text-[#888] hover:text-white hover:bg-white/6 transition-all"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Full-screen Mobile menu ──────────────────────────────── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] min-[1100px]:hidden flex flex-col" style={{ background: "var(--background, #0a0a0f)" }}>
          {/* Header row */}
          <div className="flex items-center justify-between px-5 h-14 border-b border-[#1e1e2e] flex-shrink-0">
            <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#E8955A22]">
                <Image src="/corecode-cli.png" alt="CoreCode" width={32} height={32} className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-white text-[17px] tracking-tight">CoreCode</span>
            </Link>
            <button
              aria-label="Close menu"
              className="p-2 rounded-lg text-[#888] hover:text-white hover:bg-white/6 transition-all"
              onClick={() => setMobileOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable nav links */}
          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
            {NAV_ITEMS.map((item) => {
              const label = lang === "en" ? item.labelEn : item.label;

              if (item.children) {
                return (
                  <div key={item.label} className="mb-2">
                    <p className="text-[10px] font-semibold text-[#444] uppercase tracking-widest px-3 py-2 mt-2">
                      {label}
                    </p>
                    {item.children.map((child) => {
                      const childLabel = lang === "en" ? child.labelEn : child.label;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          target={child.external ? "_blank" : undefined}
                          rel={child.external ? "noopener noreferrer" : undefined}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 px-3 py-3.5 rounded-xl text-[#888] hover:text-white hover:bg-white/5 transition-all text-base"
                        >
                          {childLabel}
                          {child.external && <span className="ml-auto text-[#444] text-xs">↗</span>}
                        </Link>
                      );
                    })}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3.5 rounded-xl text-[#888] hover:text-white hover:bg-white/5 transition-all text-base"
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Footer actions */}
          <div className="px-5 py-6 border-t border-[#1e1e2e] space-y-3 flex-shrink-0">
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-[#888] hover:text-white transition-all text-sm"
            >
              <GitFork className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-[#888] hover:text-[#7289DA] transition-all text-sm"
            >
              <Puzzle className="w-4 h-4" />
              VS Code Extension
            </a>
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full text-sm mt-2"
            >
              {t.nav.getStarted}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
