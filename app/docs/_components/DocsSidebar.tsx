"use client";

import { useState } from "react";
import { ChevronRight, BookOpen, Terminal, Settings, Code2, Wrench, Database, FileCode, Zap } from "lucide-react";
import { clsx } from "clsx";
import { useLanguage } from "@/contexts/LanguageContext";

export function DocsSidebar() {
  const { t } = useLanguage();
  const d = t.docs;

  const NAV_SECTIONS = [
    {
      id: "gettingStarted",
      title: d.sidebar.gettingStarted,
      icon: BookOpen,
      items: [
        { id: "installation", label: d.sidebar.items.installation },
        { id: "configuration", label: d.sidebar.items.configuration },
        { id: "firstRun", label: d.sidebar.items.firstRun },
        { id: "quickRef", label: d.sidebar.items.quickRef },
      ],
    },
    {
      id: "providers",
      title: d.sidebar.providers,
      icon: Database,
      items: [
        { id: "groq", label: "Groq" },
        { id: "openai", label: "OpenAI" },
        { id: "gemini", label: "Gemini" },
        { id: "anthropic", label: "Anthropic" },
        { id: "ollama", label: "Ollama" },
        { id: "compatible", label: "OpenAI-Compatible" },
      ],
    },
    {
      id: "commands",
      title: d.sidebar.commands,
      icon: Terminal,
      items: [
        { id: "model", label: "/model" },
        { id: "provider", label: "/provider" },
        { id: "add", label: "/add" },
        { id: "system", label: "/system" },
        { id: "history", label: "/history" },
        { id: "clear", label: "/clear" },
        { id: "status", label: "/status" },
        { id: "help", label: "/help" },
      ],
    },
    {
      id: "codeAgent",
      title: d.sidebar.codeAgent,
      icon: Code2,
      items: [
        { id: "overview", label: d.sidebar.items.overview },
        { id: "fileReading", label: d.sidebar.items.fileReading },
        { id: "diffApply", label: d.sidebar.items.diffApply },
        { id: "projectContext", label: d.sidebar.items.projectContext },
      ],
    },
    {
      id: "tools",
      title: d.sidebar.tools,
      icon: Wrench,
      items: [
        { id: "fileTool", label: d.sidebar.items.fileTool },
        { id: "bashTool", label: d.sidebar.items.bashTool },
        { id: "webSearch", label: d.sidebar.items.webSearch },
        { id: "diffTool", label: d.sidebar.items.diffTool },
      ],
    },
    {
      id: "configuration",
      title: d.sidebar.configuration,
      icon: Settings,
      items: [
        { id: "envRef", label: d.sidebar.items.envRef },
        { id: "customModels", label: d.sidebar.items.customModels },
        { id: "sessionMgmt", label: d.sidebar.items.sessionMgmt },
        { id: "exportImport", label: d.sidebar.items.exportImport },
      ],
    },
    {
      id: "advanced",
      title: d.sidebar.advanced,
      icon: Zap,
      items: [
        { id: "sessionMgmt", label: d.sidebar.items.sessionMgmt },
        { id: "exportImport", label: d.sidebar.items.exportImport },
        { id: "customModels", label: d.sidebar.items.customModels },
      ],
    },
    {
      id: "apiRef",
      title: d.sidebar.apiRef,
      icon: FileCode,
      items: [
        { id: "ts-sdk", label: "TypeScript SDK" },
        { id: "provider-interface", label: "Provider Interface" },
        { id: "message-format", label: "Message Format" },
      ],
    },
  ];

  const [expandedSections, setExpandedSections] = useState<string[]>([NAV_SECTIONS[0].id]);
  const [activeItem, setActiveItem] = useState(NAV_SECTIONS[0].items[0].id);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <aside className="hidden lg:block w-60 flex-shrink-0 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
      <div className="pb-10 space-y-1">
        {NAV_SECTIONS.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.includes(section.id);
          return (
            <div key={section.id}>
              <button
                onClick={() => toggleSection(section.id)}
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
                      key={item.id}
                      onClick={() => setActiveItem(item.id)}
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
