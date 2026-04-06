import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { SplashScreen } from "@/components/SplashScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CoreCode — Agente de IA para Desenvolvedores",
  description:
    "CoreCode é uma CLI de agente de IA multi-modelo para desenvolvedores. Use Groq, OpenAI, Gemini, Anthropic ou Ollama pelo terminal. Zero lock-in, 100% código aberto.",
  keywords: ["AI CLI", "ferramentas para dev", "Groq", "OpenAI", "Ollama", "agente de código", "terminal IA", "corecode"],
  authors: [{ name: "Estevam Souza", url: "https://github.com/estevam5s" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "CoreCode — Agente de IA para Desenvolvedores",
    description: "Qualquer modelo. Toda ferramenta. Zero limites.",
    type: "website",
    url: "https://core-code-landing.vercel.app/",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "CoreCode — Agente de IA para Desenvolvedores",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreCode — Agente de IA para Desenvolvedores",
    description: "Qualquer modelo. Toda ferramenta. Zero limites.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#e8e8f0]">
        <LanguageProvider>
          <SplashScreen />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
