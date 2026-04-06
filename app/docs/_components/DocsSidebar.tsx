"use client";

import { useState } from "react";
import { ChevronRight, BookOpen, Terminal, Settings, Code2, Wrench, Database, FileCode, Zap } from "lucide-react";
import { clsx } from "clsx";
import { useLanguage } from "@/contexts/LanguageContext";

type SidebarItem = {
  id: string;
  label: string;
  scrollTarget: string; // DOM element id to scrollIntoView
};

type SidebarSection = {
  id: string;
  title: string;
  icon: React.ElementType;
  scrollTarget: string;
  items: SidebarItem[];
};

function buildSections(d: ReturnType<typeof useLanguage>["t"]["docs"]): SidebarSection[] {
  return [
    {
      id: "gettingStarted",
      title: d.sidebar.gettingStarted,
      icon: BookOpen,
      scrollTarget: "installation",
      items: [
        { id: "installation", label: d.sidebar.items.installation, scrollTarget: "doc-installation" },
        { id: "configuration", label: d.sidebar.items.configuration, scrollTarget: "doc-configuration" },
        { id: "firstRun", label: d.sidebar.items.firstRun, scrollTarget: "doc-first-run" },
        { id: "quickRef", label: d.sidebar.items.quickRef, scrollTarget: "doc-quick-ref" },
      ],
    },
    {
      id: "providers",
      title: d.sidebar.providers,
      icon: Database,
      scrollTarget: "providers",
      items: [
        { id: "groq", label: "Groq", scrollTarget: "doc-groq" },
        { id: "openai", label: "OpenAI", scrollTarget: "doc-openai" },
        { id: "gemini", label: "Gemini", scrollTarget: "doc-gemini" },
        { id: "anthropic", label: "Anthropic", scrollTarget: "doc-anthropic" },
        { id: "ollama", label: "Ollama", scrollTarget: "doc-ollama" },
        { id: "compatible", label: "OpenAI-Compatible", scrollTarget: "doc-compatible" },
      ],
    },
    {
      id: "commands",
      title: d.sidebar.commands,
      icon: Terminal,
      scrollTarget: "commands",
      items: [
        { id: "cmd-model", label: "/model", scrollTarget: "commands" },
        { id: "cmd-provider", label: "/provider", scrollTarget: "commands" },
        { id: "cmd-add", label: "/add", scrollTarget: "commands" },
        { id: "cmd-system", label: "/system", scrollTarget: "commands" },
        { id: "cmd-history", label: "/history", scrollTarget: "commands" },
        { id: "cmd-clear", label: "/clear", scrollTarget: "commands" },
        { id: "cmd-status", label: "/status", scrollTarget: "commands" },
        { id: "cmd-help", label: "/help", scrollTarget: "commands" },
      ],
    },
    {
      id: "codeAgent",
      title: d.sidebar.codeAgent,
      icon: Code2,
      scrollTarget: "code-agent",
      items: [
        { id: "ca-overview", label: d.sidebar.items.overview, scrollTarget: "code-agent" },
        { id: "ca-fileReading", label: d.sidebar.items.fileReading, scrollTarget: "doc-file-reading" },
        { id: "ca-diffApply", label: d.sidebar.items.diffApply, scrollTarget: "doc-diff-apply" },
        { id: "ca-bashTool", label: d.sidebar.items.bashTool, scrollTarget: "doc-bash-tool" },
      ],
    },
    {
      id: "tools",
      title: d.sidebar.tools,
      icon: Wrench,
      scrollTarget: "tools",
      items: [
        { id: "t-fileTool", label: d.sidebar.items.fileTool, scrollTarget: "doc-file-tool" },
        { id: "t-webSearch", label: d.sidebar.items.webSearch, scrollTarget: "doc-web-search" },
        { id: "t-bashTool", label: d.sidebar.items.bashTool, scrollTarget: "doc-bash-tool" },
      ],
    },
    {
      id: "advanced",
      title: d.sidebar.advanced,
      icon: Zap,
      scrollTarget: "advanced",
      items: [
        { id: "adv-session", label: d.sidebar.items.sessionMgmt, scrollTarget: "doc-session-mgmt" },
        { id: "adv-export", label: d.sidebar.items.exportImport, scrollTarget: "doc-export" },
        { id: "adv-custom", label: d.sidebar.items.customModels, scrollTarget: "doc-custom-models" },
      ],
    },
    {
      id: "configuration",
      title: d.sidebar.configuration,
      icon: Settings,
      scrollTarget: "configuration",
      items: [
        { id: "cfg-env", label: d.sidebar.items.envRef, scrollTarget: "configuration" },
        { id: "cfg-custom", label: d.sidebar.items.customModels, scrollTarget: "doc-custom-models" },
        { id: "cfg-runtime", label: "Runtime API Keys", scrollTarget: "doc-runtime-keys" },
      ],
    },
    {
      id: "apiRef",
      title: d.sidebar.apiRef,
      icon: FileCode,
      scrollTarget: "commands",
      items: [
        { id: "api-ts", label: "TypeScript SDK", scrollTarget: "commands" },
        { id: "api-provider", label: "Provider Interface", scrollTarget: "providers" },
        { id: "api-msg", label: "Message Format", scrollTarget: "commands" },
      ],
    },
  ];
}

function scrollTo(targetId: string) {
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function DocsSidebar() {
  const { t } = useLanguage();
  const d = t.docs;
  const sections = buildSections(d);

  const [expandedSections, setExpandedSections] = useState<string[]>([sections[0].id]);
  const [activeItem, setActiveItem] = useState(sections[0].items[0].id);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSectionClick = (section: SidebarSection) => {
    toggleSection(section.id);
    scrollTo(section.scrollTarget);
  };

  const handleItemClick = (item: SidebarItem) => {
    setActiveItem(item.id);
    scrollTo(item.scrollTarget);
  };

  return (
    <aside className="hidden lg:block w-60 flex-shrink-0 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
      <div className="pb-10 space-y-1">
        {sections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.includes(section.id);
          return (
            <div key={section.id}>
              <button
                onClick={() => handleSectionClick(section)}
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
                    "w-3.5 h-3.5 text-[#444] transition-transform duration-200",
                    isExpanded && "rotate-90"
                  )}
                />
              </button>

              {isExpanded && (
                <div className="ml-4 pl-3 border-l border-[#1e1e2e] mt-1 mb-2 space-y-0.5">
                  {section.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={clsx(
                        "block w-full text-left px-2 py-1.5 rounded text-xs transition-colors",
                        activeItem === item.id
                          ? "text-[#E8955A] bg-[#E8955A0a]"
                          : "text-[#555] hover:text-[#888]"
                      )}
                    >
                      {item.label}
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
