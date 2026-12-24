"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { clsx } from "clsx";

interface CopyButtonProps {
  text: string;
  className?: string;
  variant?: "icon" | "text";
}

export function CopyButton({ text, className, variant = "icon" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (variant === "text") {
    return (
      <button
        onClick={handleCopy}
        className={clsx(
          "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all text-sm font-medium",
          copied
            ? "border-green-500 text-green-400 bg-green-500/10"
            : "border-[#1e1e2e] text-[#888] hover:border-[#E8955A] hover:text-[#E8955A] bg-[#111118]",
          className
        )}
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        {copied ? "Copied!" : "Copy"}
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className={clsx(
        "p-1.5 rounded transition-all",
        copied
          ? "text-green-400"
          : "text-[#555] hover:text-[#E8955A]",
        className
      )}
      title="Copy to clipboard"
    >
      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
    </button>
  );
}
