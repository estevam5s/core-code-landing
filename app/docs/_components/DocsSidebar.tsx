"use client";

import { useState } from "react";
import { ChevronRight, BookOpen, Terminal, Settings, Code2, Wrench, Database, FileCode } from "lucide-react";
import { clsx } from "clsx";

const NAV_SECTIONS = [
  {
    title: "Getting Started",
    icon: BookOpen,
    items: ["Installation", "Configuration", "First Run", "Quick Reference"],
  },
  {
    title: "Providers",
    icon: Database,
    items: ["Groq", "OpenAI", "Gemini", "Anthropic", "Ollama", "OpenAI-Compatible"],
  },
  {
    title: "Commands",
    icon: Terminal,
    items: ["/model", "/provider", "/add", "/system", "/history", "/clear", "/status", "/help"],
  },
  {
    title: "Code Agent",
    icon: Code2,
    items: ["Overview", "File Reading", "Diff & Apply", "Project Context"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["File Tool", "Bash Tool", "Web Search", "Diff Tool"],
  },
  {
    title: "Configuration",
    icon: Settings,
    items: [".env Reference", "Profile System", "Custom Models"],
  },
  {
    title: "API Reference",
    icon: FileCode,
    items: ["TypeScript SDK", "Provider Interface", "Message Format"],
  },
];

export function DocsSidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["Getting Started"]);
  const [activeItem, setActiveItem] = useState("Installation");

  const toggleSection = (title: string) => {
    setExpandedSections((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  return (
    <aside className="hidden lg:block w-60 flex-shrink-0 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
      <div className="pb-10 space-y-1">
        {NAV_SECTIONS.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.includes(section.title);
          return (
            <div key={section.title}>
              <button
                onClick={() => toggleSection(section.title)}
                className="flex items-center justify-between w-full text-left px-3 py-2 rounded-lg hover:bg-[#111118] group transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#555] group-hover:text-[#E8955A] transition-colors" />
                  <span className="text-sm font-medium text-[#888] group-hover:text-white transition-colors">
                    {section.title}
                  </span>
                </div>
                <ChevronRight
                  className={clsx(
                    "w-3.5 h-3.5 text-[#444] transition-transform",
                    isExpanded && "rotate-90"
                  )}
                />
              </button>

              {isExpanded && (
                <div className="ml-4 pl-3 border-l border-[#1e1e2e] mt-1 mb-2 space-y-0.5">
                  {section.items.map((item) => (
                    <button
                      key={item}
                      onClick={() => setActiveItem(item)}
                      className={clsx(
                        "block w-full text-left px-2 py-1.5 rounded text-xs transition-colors",
                        activeItem === item
                          ? "text-[#E8955A] bg-[#E8955A0a]"
                          : "text-[#555] hover:text-[#888]"
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
