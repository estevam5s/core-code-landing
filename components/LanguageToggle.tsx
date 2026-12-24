"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === "pt" ? "en" : "pt")}
      className="relative flex items-center gap-0.5 rounded-full border border-[#1e1e2e] bg-[#0d0d14] p-0.5 text-xs font-mono hover:border-[#E8955A44] transition-colors group"
      title={lang === "pt" ? "Switch to English" : "Mudar para Português"}
    >
      <span
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          lang === "pt"
            ? "bg-[#E8955A] text-white"
            : "text-[#555] group-hover:text-[#888]"
        }`}
      >
        PT
      </span>
      <span
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          lang === "en"
            ? "bg-[#E8955A] text-white"
            : "text-[#555] group-hover:text-[#888]"
        }`}
      >
        EN
      </span>
    </button>
  );
}
