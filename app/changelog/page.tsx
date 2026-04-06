import type { Metadata } from "next";
import { ChangelogPageContent } from "./_components/ChangelogPageContent";

export const metadata: Metadata = {
  title: "Changelog — CoreCode",
  description:
    "Histórico completo de versões do CoreCode CLI. Veja todas as novidades, melhorias e correções de cada release — do v0.1.9 ao v0.2.4 e além.",
  openGraph: {
    title: "Changelog — CoreCode",
    description: "Histórico de versões do CoreCode CLI. Novidades, melhorias e correções.",
    images: [{ url: "/og?title=Changelog&sub=Histórico+de+versões", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Changelog — CoreCode",
    images: ["/og?title=Changelog&sub=Histórico+de+versões"],
  },
};

export default function ChangelogPage() {
  return <ChangelogPageContent />;
}
