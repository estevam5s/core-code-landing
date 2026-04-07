import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SplashScreen } from "@/components/SplashScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://core-code-landing.vercel.app";

export const viewport: Viewport = {
  themeColor: "#E8955A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "CoreCode — CLI de IA para Desenvolvedores",
    template: "%s | CoreCode",
  },
  description:
    "CoreCode é uma CLI de agente de IA multi-modelo para desenvolvedores. Use Groq, OpenAI, Gemini, Anthropic, Mistral ou Ollama direto no terminal. 348 modelos. Zero lock-in. 100% open source.",

  keywords: [
    "CoreCode",
    "CLI IA",
    "CLI inteligência artificial",
    "AI CLI tool",
    "terminal IA",
    "agente de código IA",
    "corecode CLI",
    "Groq CLI",
    "OpenAI terminal",
    "Gemini terminal",
    "Anthropic CLI",
    "Ollama CLI",
    "Mistral CLI",
    "OpenRouter CLI",
    "DeepSeek CLI",
    "multi-model AI",
    "developer AI tool",
    "npm AI CLI",
    "open source AI CLI",
    "ferramenta IA desenvolvedor",
    "terminal inteligente",
    "LLM CLI",
    "corecode npm",
    "install corecode",
    "corecode install",
    "estevam souza",
    "corecode github",
  ],

  authors: [
    { name: "Estevam Souza", url: "https://github.com/estevam5s" },
  ],
  creator: "Estevam Souza",
  publisher: "Estevam Souza",
  category: "Developer Tools",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
    url: BASE_URL,
    siteName: "CoreCode",
    title: "CoreCode — CLI de IA para Desenvolvedores",
    description:
      "Qualquer modelo. Toda ferramenta. Zero limites. CLI open source com suporte a Groq, OpenAI, Gemini, Anthropic, Ollama e mais 348 modelos via OpenRouter.",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "CoreCode — CLI de IA para Desenvolvedores. Qualquer modelo. Toda ferramenta. Zero limites.",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@estevam5s",
    creator: "@estevam5s",
    title: "CoreCode — CLI de IA para Desenvolvedores",
    description:
      "Qualquer modelo. Toda ferramenta. Zero limites. CLI open source com 348 modelos de IA direto no terminal.",
    images: [
      {
        url: "/og",
        alt: "CoreCode CLI — AI para desenvolvedores",
      },
    ],
  },

  alternates: {
    canonical: BASE_URL,
    languages: {
      "pt-BR": BASE_URL,
      "en-US": BASE_URL,
    },
  },

  verification: {
    google: "google-site-verification-placeholder",
  },

  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "CoreCode",
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#E8955A",
    "msapplication-config": "/browserconfig.xml",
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
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: "CoreCode",
                alternateName: ["CoreCode CLI", "corecode"],
                applicationCategory: "DeveloperApplication",
                applicationSubCategory: "AI CLI Tool",
                operatingSystem: "macOS, Linux, Windows",
                url: BASE_URL,
                downloadUrl: "https://www.npmjs.com/package/@estevamsl/corecode",
                installUrl: "https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh",
                softwareVersion: "0.2.4",
                releaseNotes: `${BASE_URL}/changelog`,
                screenshot: `${BASE_URL}/og-image.png`,
                image: `${BASE_URL}/og-image.png`,
                description:
                  "CoreCode é uma CLI de agente de IA multi-modelo open source para desenvolvedores. Suporta Groq, OpenAI, Gemini, Anthropic, Mistral, Ollama e 348 modelos via OpenRouter. Zero lock-in, 100% código aberto.",
                featureList: [
                  "Suporte a 348+ modelos de IA via OpenRouter",
                  "Integração com Groq, OpenAI, Gemini, Anthropic, Mistral, Ollama",
                  "Autocomplete de comandos com / no terminal",
                  "Menu de saída interativo com resumo de sessão",
                  "Execução de ferramentas: bash, busca, arquivos",
                  "Multi-provider sem lock-in",
                  "100% open source — MIT License",
                  "Instalação via npm ou curl",
                ],
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                },
                author: {
                  "@type": "Person",
                  name: "Estevam Souza",
                  url: "https://github.com/estevam5s",
                },
                publisher: {
                  "@type": "Person",
                  name: "Estevam Souza",
                  url: "https://github.com/estevam5s",
                },
                license: "https://opensource.org/licenses/MIT",
                codeRepository: "https://github.com/estevam5s/CoreCode",
                programmingLanguage: ["TypeScript", "JavaScript", "Shell"],
                keywords:
                  "CLI, AI, LLM, terminal, Groq, OpenAI, Gemini, Anthropic, Ollama, OpenRouter, open source, developer tools",
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "5",
                  ratingCount: "1",
                  bestRating: "5",
                  worstRating: "1",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "CoreCode",
                url: BASE_URL,
                description:
                  "Site oficial do CoreCode — CLI de agente de IA multi-modelo para desenvolvedores.",
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: `${BASE_URL}/blog?q={search_term_string}`,
                  },
                  "query-input": "required name=search_term_string",
                },
                publisher: {
                  "@type": "Person",
                  name: "Estevam Souza",
                  url: "https://github.com/estevam5s",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
                  { "@type": "ListItem", position: 2, name: "Preços", item: `${BASE_URL}/pricing` },
                  { "@type": "ListItem", position: 3, name: "Providers", item: `${BASE_URL}/providers` },
                  { "@type": "ListItem", position: 4, name: "Blog", item: `${BASE_URL}/blog` },
                  { "@type": "ListItem", position: 5, name: "Changelog", item: `${BASE_URL}/changelog` },
                  { "@type": "ListItem", position: 6, name: "Comunidade", item: `${BASE_URL}/community` },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "O que é o CoreCode?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "CoreCode é uma CLI (Command Line Interface) de agente de inteligência artificial open source para desenvolvedores. Permite usar modelos de IA como Groq, OpenAI, Gemini, Anthropic, Mistral e Ollama diretamente pelo terminal.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Como instalar o CoreCode?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Instale via npm: npm install -g @estevamsl/corecode. Ou via curl: curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh. Requer Node.js 20+.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "O CoreCode é gratuito?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Sim, o CoreCode é 100% gratuito e open source sob licença MIT. Você precisará das suas próprias chaves de API dos provedores que desejar usar (Groq oferece plano gratuito).",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Quais modelos de IA o CoreCode suporta?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "O CoreCode suporta mais de 348 modelos via OpenRouter, além de Groq (llama, gemma, mistral), OpenAI (GPT-4, GPT-3.5), Google Gemini, Anthropic Claude, Mistral e modelos locais via Ollama.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Como usar o CoreCode após instalar?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Execute 'corecode' no terminal. Configure seu provider com /provider groq e adicione sua API key. Use /help para ver todos os comandos disponíveis.",
                    },
                  },
                ],
              },
            ]),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#e8e8f0]">
        <ThemeProvider>
          <LanguageProvider>
            <SplashScreen />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
