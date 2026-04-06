import type { Metadata } from "next";
import { CommunityPageContent } from "./_components/CommunityPageContent";

export const metadata: Metadata = {
  title: "Comunidade — CoreCode",
  description:
    "Junte-se à comunidade CoreCode. Contribua no GitHub, tire dúvidas, reporte issues e ajude a construir a melhor CLI de IA open source para desenvolvedores.",
  openGraph: {
    title: "Comunidade — CoreCode",
    description: "Contribua, reporte issues e construa o CoreCode junto com a comunidade.",
    images: [{ url: "/og?title=Comunidade&sub=Open+source+%E2%80%94+construído+pela+comunidade", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comunidade — CoreCode",
    images: ["/og?title=Comunidade&sub=Open+source+%E2%80%94+construído+pela+comunidade"],
  },
};

export default function CommunityPage() {
  return <CommunityPageContent />;
}
