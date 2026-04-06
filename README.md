<div align="center">

<img src="./public/docs-banner.svg" alt="CoreCode Landing" width="100%" />

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16.2-white?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-E8955A?style=flat-square)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/license-MIT-white?style=flat-square)](./LICENSE)

**Landing page oficial do CoreCode — Next.js 16 · App Router · Tailwind v4 · i18n PT/EN**

[**🌐 core-code-landing.vercel.app**](https://core-code-landing.vercel.app/) · [**📦 npm do CoreCode**](https://www.npmjs.com/package/@estevamsl/corecode) · [**⭐ CLI no GitHub**](https://github.com/estevam5s/CoreCode)

</div>

---

## Visão geral

**Core-Landing** é o site oficial do [CoreCode](https://github.com/estevam5s/CoreCode), agente de IA multi-modelo para terminal. Construído com Next.js 16 App Router, Tailwind CSS v4, Framer Motion e um sistema de internacionalização (i18n) PT/EN sem dependências externas.

### Funcionalidades do site

| Funcionalidade | Detalhes |
|---|---|
| **i18n PT/EN** | React Context + `localStorage`, toggle na navbar |
| **Instalar via npm** | Toggle `npm / curl` no hero, how-it-works e CTA |
| **Efeitos especiais** | Partículas flutuantes, glow, shimmer, scanline |
| **Terminal animado** | Simulação typewriter da sessão CoreCode |
| **App Router** | `/`, `/docs`, `/pricing`, `/providers` — SSG |
| **SEO completo** | OG image SVG, Twitter card, favicon SVG, metadados PT |
| **Design system** | Laranja `#E8955A`, fundo `#0a0a0f`, glassmorphism |

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|---|---|
| Node.js | ≥ 20 |
| npm | ≥ 9 |

---

## Instalação e desenvolvimento

```bash
# Clone o repositório
git clone https://github.com/estevam5s/CoreCode.git
cd CoreCode/Core-Landing

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento (porta 1221)
npm run dev
```

Acesse: **http://localhost:1221**

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Desenvolvimento em `localhost:1221` (Turbopack) |
| `npm run build` | Build de produção otimizado |
| `npm run start` | Servidor de produção em `localhost:1221` |
| `npm run lint` | Verificação ESLint |

---

## Estrutura do projeto

```
Core-Landing/
├── app/
│   ├── layout.tsx               # Root layout — LanguageProvider, metadata, favicon
│   ├── page.tsx                 # Homepage (/)
│   ├── globals.css              # Tailwind + animações customizadas
│   ├── _sections/
│   │   ├── HeroSection.tsx      # Hero com terminal animado + toggle npm/curl
│   │   ├── FeaturesSection.tsx  # Grid de 9 funcionalidades traduzidas
│   │   ├── HowItWorksSection.tsx# 3 passos com MiniTerminal + toggle npm/curl
│   │   ├── ProvidersSection.tsx # Cards dos 7 provedores FREE/LOCAL/PAID
│   │   ├── PricingSection.tsx   # Planos Free / Pro com tabela comparativa
│   │   └── CtaSection.tsx       # CTA final com toggle npm/curl
│   ├── docs/
│   │   ├── page.tsx             # Documentação técnica (/docs)
│   │   └── _components/
│   │       ├── DocsSidebar.tsx  # Navegação lateral
│   │       └── DocsContent.tsx  # Conteúdo com CodeBlock + copy
│   ├── pricing/
│   │   └── page.tsx             # Preços detalhados (/pricing)
│   └── providers/
│       └── page.tsx             # Provedores de IA (/providers)
├── components/
│   ├── Navbar.tsx               # Navbar fixa — logo SVG, links, LanguageToggle
│   ├── Footer.tsx               # Rodapé — 4 colunas, MIT, npm badge
│   ├── Terminal.tsx             # Simulador terminal (Terminal + MiniTerminal)
│   ├── CopyButton.tsx           # Botão copiar (ícone → check 2s)
│   └── LanguageToggle.tsx       # Toggle PT | EN
├── contexts/
│   └── LanguageContext.tsx      # Contexto de idioma + hook useLanguage()
├── lib/
│   └── i18n.ts                  # Todas as strings PT e EN
└── public/
    ├── icon.svg                 # Favicon SVG (terminal laranja 64×64)
    ├── og-image.svg             # OG image (1200×630)
    └── docs-banner.svg          # Banner documentação (1200×400)
```

---

## Sistema de internacionalização (i18n)

Sem `next-intl`, sem `i18next` — só React Context e `localStorage`.

### Arquitetura

```
lib/i18n.ts                   → objeto com todas as strings PT e EN
contexts/LanguageContext.tsx  → Provider + hook useLanguage()
components/LanguageToggle.tsx → botão PT | EN na navbar
```

### Usar em um componente

```tsx
"use client";
import { useLanguage } from "@/contexts/LanguageContext";

export function MinhaSecao() {
  const { t, lang } = useLanguage();
  return <h1>{t.hero.headline1}</h1>;
}
```

### Estrutura das traduções (`lib/i18n.ts`)

```ts
export const translations = {
  pt: {
    nav:        { docs, pricing, providers, getStarted, github },
    hero:       { badge, headline1-3, subtitle, cta, installLabel, stats },
    features:   { badge, heading, subheading, items[9], commands[8] },
    howItWorks: { badge, heading, subheading, steps[3] },
    providers:  { badge, heading, subheading, tags },
    pricing:    { badge, heading, plans },
    cta:        { badge, heading, subheading, buttons, note },
    footer:     { description, product, providers, copyright },
  },
  en: { /* mesma estrutura em inglês */ },
};
```

### Adicionar string nova

1. Adicione em `lib/i18n.ts` nos dois idiomas
2. Use `t.suaChave` nos componentes via `useLanguage()`
3. TypeScript infere o tipo automaticamente

---

## Toggle de instalação npm / curl

Presente em `HeroSection`, `HowItWorksSection` e `CtaSection`:

```tsx
const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");

const cmd = installTab === "curl"
  ? "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh"
  : "npm install -g @estevamsl/corecode";
```

O método **npm** é selecionado por padrão por ser universal e não precisar de bash.

---

## Efeitos especiais (CSS puro)

Definidos em `app/globals.css`:

| Classe | Efeito | Onde é usado |
|---|---|---|
| `.particle-float` | Partículas flutuantes (18 pontos animados) | HeroSection |
| `.animate-glow-pulse` | Pulso de brilho laranja | Terminal no Hero |
| `.gradient-text` | Shimmer laranja animado | Headlines |
| `.card-hover` | Borda gradiente ao hover | Feature cards |
| `.glass` | Glassmorphism (blur + transparência) | Cards gerais |
| `.glow-orange` | Sombra laranja suave | Install boxes |
| `.glow-orange-strong` | Glow intenso | CTA install box |
| `.neon-text` | Text-shadow neon | Destaques |
| `.scanline` | Linha CRT animada | Seções |
| `.bg-grid` | Grade de pontos no fundo | Hero, CTA |
| `.animate-fade-up` | Entrada com delay escalonado | Hero elements |

### Partículas (HeroSection)

```tsx
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  style: {
    width: `${2 + (i % 3)}px`,
    left:  `${(i * 5.7 + 3) % 95}%`,
    top:   `${(i * 7.3 + 10) % 88}%`,
    animationDelay:    `${i * 0.4}s`,
    animationDuration: `${4 + (i % 4)}s`,
  }
}));
```

---

## Imagens SVG geradas

Todas as imagens são SVGs programáticos — sem assets externos.

### `public/icon.svg` — 64×64
Ícone do site: terminal com `[ >_ ▋ ]` em laranja.
Usado como favicon, ícone no browser e logo na navbar.

### `public/og-image.svg` — 1200×630
Imagem social para compartilhamento:
- Logo CoreCode (CORE + CODE em laranja)
- Mockup de terminal com código real
- Badges: versão, npm, MIT
- Rodapé: URL do site e autor

### `public/docs-banner.svg` — 1200×400
Banner de documentação:
- Ícone + nome + versão
- Tags: Multi-Model CLI, Open Source, MIT
- Preview de comandos em fade
- Usado no topo deste README e do CoreCode

---

## Design system

### Paleta de cores

| Token CSS | Hex | Uso |
|---|---|---|
| `--primary` | `#E8955A` | Laranja principal — botões, dots, destaques |
| `--secondary` | `#D4603A` | Laranja escuro — hover, gradientes |
| `--background` | `#0a0a0f` | Fundo global |
| `--card` | `#111118` | Fundo de cards e terminais |
| `--border` | `#1e1e2e` | Bordas e separadores |
| `--foreground` | `#e8e8f0` | Texto principal |

### Tipografia

| Fonte | Variável | Uso |
|---|---|---|
| Geist | `--font-geist-sans` | Texto, UI, headings |
| Geist Mono | `--font-geist-mono` | Código, terminal, badges, comandos |

### Componentes principais

| Componente | Arquivo | Props |
|---|---|---|
| `Terminal` | `components/Terminal.tsx` | `className` |
| `MiniTerminal` | `components/Terminal.tsx` | `lines[]`, `highlightLine`, `className` |
| `CopyButton` | `components/CopyButton.tsx` | `text`, `className`, `variant` |
| `LanguageToggle` | `components/LanguageToggle.tsx` | — |
| `Navbar` | `components/Navbar.tsx` | — |
| `Footer` | `components/Footer.tsx` | — |

---

## Rotas e páginas

| Rota | Conteúdo | Renderização |
|---|---|---|
| `/` | Hero → Features → How It Works → Providers → Pricing → CTA | Static |
| `/docs` | Sidebar + documentação técnica completa com CodeBlock | Static |
| `/pricing` | Tabela comparativa Free / Pro / Enterprise (29 features) | Static |
| `/providers` | Detalhes de cada provedor: modelos, chave, links | Static |

---

## SEO e metadados

```ts
// app/layout.tsx
export const metadata: Metadata = {
  title: "CoreCode — Agente de IA para Desenvolvedores",
  description: "CoreCode é uma CLI de agente de IA multi-modelo...",
  authors: [{ name: "Estevam Souza", url: "https://github.com/estevam5s" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    url: "https://core-code-landing.vercel.app/",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.svg"],
  },
};
```

---

## Deploy no Vercel

```bash
# Via Vercel CLI
npm i -g vercel
vercel --prod
```

Ou conecte o repositório em [vercel.com](https://vercel.com):
- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Root Directory**: `Core-Landing`

O site é 100% estático (SSG) — pré-renderizado em build, sem runtime de servidor.

---

## Adicionando uma nova seção

1. Crie `app/_sections/MinhaSecao.tsx`:

```tsx
"use client";
import { useLanguage } from "@/contexts/LanguageContext";

export function MinhaSecao() {
  const { t } = useLanguage();
  return (
    <section className="py-24 px-4">
      <h2>{t.minhaSecao.heading}</h2>
    </section>
  );
}
```

2. Adicione strings em `lib/i18n.ts` (PT e EN)
3. Importe e adicione em `app/page.tsx`

---

## Contribuindo

```bash
# Fork → clone
git clone https://github.com/estevam5s/CoreCode.git
cd CoreCode/Core-Landing

# Branch de feature
git checkout -b feature/minha-melhoria

# Desenvolva
npm run dev

# Verifique o build antes do PR
npm run build

# PR para a branch main
```

---

## Autor

Criado por **Estevam Souza**

- GitHub: [@estevam5s](https://github.com/estevam5s)
- CLI: [npmjs.com/package/@estevamsl/corecode](https://www.npmjs.com/package/@estevamsl/corecode)
- Site: [core-code-landing.vercel.app](https://core-code-landing.vercel.app/)

---

## Licença

MIT © [Estevam Souza](https://github.com/estevam5s)
