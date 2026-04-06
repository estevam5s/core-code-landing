import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CoreCode — AI CLI for Developers",
  description:
    "CoreCode is a multi-model AI CLI for developers. Use Groq, OpenAI, Gemini, Anthropic, or Ollama from your terminal. Zero lock-in, 100% open source.",
  keywords: ["AI CLI", "developer tools", "Groq", "OpenAI", "Ollama", "code agent", "terminal AI"],
  authors: [{ name: "CoreCode" }],
  openGraph: {
    title: "CoreCode — AI CLI for Developers",
    description: "Any model. Every tool. Zero limits.",
    type: "website",
    url: "https://corecode.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreCode — AI CLI for Developers",
    description: "Any model. Every tool. Zero limits.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#e8e8f0]">
        {children}
      </body>
    </html>
  );
}
