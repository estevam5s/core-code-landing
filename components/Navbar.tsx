"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, GitFork, Puzzle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const NAV_LINKS = [
    { label: t.nav.docs, href: "/docs" },
    { label: t.nav.pricing, href: "/pricing" },
    { label: t.nav.providers, href: "/providers" },
    { label: t.nav.changelog, href: "/changelog" },
    { label: t.nav.blog, href: "/blog" },
    { label: t.nav.community, href: "/community" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-md overflow-hidden flex items-center justify-center border border-[#E8955A33]">
              <Image src="/icon.svg" alt="CoreCode" width={28} height={28} />
            </div>
            <span className="font-bold text-white text-lg tracking-tight group-hover:text-[#E8955A] transition-colors">
              CoreCode
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#888] hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-[#888] hover:text-white transition-colors"
            >
              <GitFork className="w-4 h-4" />
              {t.nav.github}
            </a>
            <a
              href="https://marketplace.visualstudio.com/items?itemName=devnull-bootloader.corecode-vscode"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-[#888] hover:text-[#7289DA] transition-colors"
              title="CoreCode VS Code Extension"
            >
              <Puzzle className="w-4 h-4" />
              <span className="hidden lg:inline">VS Code</span>
            </a>
            <LanguageToggle />
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-md bg-[#E8955A] text-white text-sm font-medium hover:bg-[#D4603A] transition-colors shadow-sm shadow-[#E8955A33]"
            >
              {t.nav.getStarted}
            </a>
          </div>

          {/* Mobile: lang toggle + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <LanguageToggle />
            <button
              className="text-[#888] hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1e1e2e] bg-[#0a0a0f] px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm text-[#888] hover:text-white transition-colors py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#888] hover:text-white transition-colors py-2"
          >
            <GitFork className="w-4 h-4" />
            {t.nav.github}
          </a>
        </div>
      )}
    </nav>
  );
}
