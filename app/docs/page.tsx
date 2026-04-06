import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DocsSidebar } from "./_components/DocsSidebar";
import { DocsContent } from "./_components/DocsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Docs — CoreCode",
  description: "Complete documentation for CoreCode AI CLI. Learn how to install, configure providers, use commands, and leverage the code agent.",
};

export default function DocsPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <div className="pt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-10">
          <DocsSidebar />
          <DocsContent />
        </div>
      </div>
      <Footer />
    </div>
  );
}
