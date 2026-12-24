"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitFork, Package, Terminal, Puzzle, X, ExternalLink, Mail, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CopyButton } from "@/components/CopyButton";

const FOOTER_COLS = [
  {
    title: "Produto",
    titleEn: "Product",
    links: [
      { label: "Funcionalidades", labelEn: "Features", href: "/#features" },
      { label: "Preços",          labelEn: "Pricing",  href: "/pricing" },
      { label: "Providers",       labelEn: "Providers", href: "/providers" },
      { label: "Changelog",       labelEn: "Changelog", href: "/changelog" },
      { label: "VS Code Extension", labelEn: "VS Code Extension", href: "https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode", external: true },
    ],
  },
  {
    title: "Recursos",
    titleEn: "Resources",
    links: [
      { label: "Blog",        labelEn: "Blog",      href: "/blog" },
      { label: "Comunidade",  labelEn: "Community", href: "/community" },
      { label: "Documentação",labelEn: "Docs",      href: "/docs" },
      { label: "Instalar",    labelEn: "Install",   href: "/#install" },
    ],
  },
  {
    title: "Links",
    titleEn: "Links",
    links: [
      { label: "GitHub",      labelEn: "GitHub",      href: "https://github.com/estevam5s/CoreCode", external: true },
      { label: "npm Package", labelEn: "npm Package", href: "https://www.npmjs.com/package/@estevamsl/corecode", external: true },
      { label: "Issues",      labelEn: "Issues",      href: "https://github.com/estevam5s/CoreCode/issues", external: true },
      { label: "Licença MIT", labelEn: "MIT License", href: "https://github.com/estevam5s/CoreCode/blob/main/LICENSE", external: true },
    ],
  },
];

const INSTALL_CMDS = [
  { label: "npm",  cmd: "npm i -g @estevamsl/corecode" },
  { label: "curl", cmd: "curl -fsSL …install.sh | sh" },
];

const SOCIAL_LINKS = [
  { href: "https://github.com/estevam5s/CoreCode",                                                              icon: GitFork, label: "GitHub",     hoverColor: "hover:text-white hover:border-[#2a2a3a]" },
  { href: "https://www.npmjs.com/package/@estevamsl/corecode",                                                  icon: Package, label: "npm",         hoverColor: "hover:text-[#CB3837] hover:border-[#CB383722]" },
  { href: "https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode",                   icon: Puzzle,  label: "VS Code",     hoverColor: "hover:text-[#7289DA] hover:border-[#7289DA22]" },
  { href: "https://x.com",                                                                                      icon: X,       label: "Twitter",     hoverColor: "hover:text-[#1d9bf0] hover:border-[#1d9bf022]" },
  { href: "mailto:contato@estevamsouza.com.br",                                                                icon: Mail,    label: "Email",       hoverColor: "hover:text-[#E8955A] hover:border-[#E8955A22]" },
];

// ─── Text hover effect (SVG with mouse-tracking gradient reveal) ──
function TextHoverEffect({ text, className = "" }: { text: string; className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPos, setMaskPos] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      const cx = ((cursor.x - rect.left) / rect.width) * 100;
      const cy = ((cursor.y - rect.top) / rect.height) * 100;
      setMaskPos({ cx: `${cx}%`, cy: `${cy}%` });
    }
  }, [cursor]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={`select-none uppercase cursor-pointer ${className}`}
    >
      <defs>
        <linearGradient id="footerTextGradient" gradientUnits="userSpaceOnUse" cx="50%" cy="50%" r="25%">
          {hovered && (
            <>
              <stop offset="0%"   stopColor="#E8955A" />
              <stop offset="25%"  stopColor="#D4603A" />
              <stop offset="50%"  stopColor="#f59e0b" />
              <stop offset="75%"  stopColor="#E8955A" />
              <stop offset="100%" stopColor="#a855f7" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="footerRevealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPos}
          transition={{ duration: 0, ease: "easeOut" }}
        >
          <stop offset="0%"   stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>

        <mask id="footerTextMask">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footerRevealMask)" />
        </mask>
      </defs>

      {/* Stroke base (faint outline when not hovering) */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-neutral-800 font-bold text-7xl"
        style={{ opacity: hovered ? 0.7 : 0.15, fontFamily: "var(--font-geist-sans, Helvetica, sans-serif)", fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.02em", transition: "opacity 0.3s" }}
      >
        {text}
      </text>

      {/* Animated draw-in stroke */}
      <motion.text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent"
        style={{ stroke: "#E8955A66", fontFamily: "var(--font-geist-sans, Helvetica, sans-serif)", fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: 5, ease: "easeInOut" }}
      >
        {text}
      </motion.text>

      {/* Gradient reveal on hover */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        stroke="url(#footerTextGradient)"
        strokeWidth="0.3"
        mask="url(#footerTextMask)"
        className="fill-transparent"
        style={{ fontFamily: "var(--font-geist-sans, Helvetica, sans-serif)", fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}
      >
        {text}
      </text>
    </svg>
  );
}

// ─── Footer background gradient ──────────────────────────────────
function FooterBgGradient() {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(125% 125% at 50% 10%, rgba(10,10,15,0.7) 50%, rgba(232,149,90,0.08) 100%)",
      }}
    />
  );
}

export function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="relative overflow-hidden rounded-t-3xl border-t border-[#1e1e2e] bg-[#07070c] w-full">
      <FooterBgGradient />

      {/* ── Main content ────────────────────────────────────────── */}
      <div className="container py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column (2 cols wide) */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E8955A22] group-hover:border-[#E8955A44] transition-colors">
                <Image src="/corecode-cli.png" alt="CoreCode" width={36} height={36} className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-white text-[17px] group-hover:text-[#E8955A] transition-colors">CoreCode</span>
            </Link>

            <p className="text-sm text-[#555] leading-relaxed max-w-xs">
              {t.footer.description}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 flex-wrap">
              {SOCIAL_LINKS.map((s) => (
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
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#333] border border-[#1e1e2e] rounded-full px-2.5 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                v0.2.6
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              <a
                href="mailto:contato@estevamsouza.com.br"
                className="flex items-center gap-2 text-xs text-[#444] hover:text-[#E8955A] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#E8955A]" />
                contato@estevamsouza.com.br
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[#444] hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#E8955A]" />
                github.com/estevam5s/CoreCode
              </a>
            </div>

            {/* Tech badges */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { label: "MIT License", accent: false },
                { label: "Node 20+",   accent: false },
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
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] hover:border-[#E8955A22] transition-colors"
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
            <p className="text-xs text-[#333]">{t.footer.copyright}</p>
          </div>
        </div>
      </div>

      {/* ── Copyright bar ───────────────────────────────────────── */}
      <div className="border-t border-[#1a1a24] relative z-10">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[#333] font-mono">
            <span className="text-[#E8955A]">●</span>
            <span>{t.footer.builtWith}</span>
            <span className="text-[#E8955A] ml-0.5">CoreCode</span>
            <span className="opacity-40 mx-1">·</span>
            <span>Estevam Souza</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/docs"     className="text-xs text-[#333] hover:text-[#555] transition-colors">Docs</Link>
            <Link href="/pricing"  className="text-xs text-[#333] hover:text-[#555] transition-colors">Pricing</Link>
            <a href="https://github.com/estevam5s/CoreCode/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="text-xs text-[#333] hover:text-[#555] transition-colors">License</a>
          </div>
        </div>
      </div>

      {/* ── TextHoverEffect banner ───────────────────────────────── */}
      <div className="hidden lg:flex h-56 -mt-16 -mb-8 relative z-10 items-end">
        <TextHoverEffect text="CoreCode" className="z-50" />
      </div>

      {/* Bottom background gradient band */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(125% 125% at 50% 10%, rgba(10,10,15,0.5) 50%, rgba(60,162,250,0.05) 100%)",
        }}
      />
    </footer>
  );
}
