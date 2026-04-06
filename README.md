<div align="center">

<img src="./public/corecode-cli.png" alt="CoreCode" width="140" />

<br/>
<br/>

# CoreCode — Landing Page Oficial

[![Next.js](https://img.shields.io/badge/Next.js-16.2-white?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vercel](https://img.shields.io/badge/deploy-Vercel-white?style=flat-square&logo=vercel)](https://core-code-landing.vercel.app/)
[![License](https://img.shields.io/badge/licença-MIT-white?style=flat-square)](./LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-Extension-5865F2?style=flat-square&logo=visualstudiocode)](https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode)

**Landing page oficial do CoreCode — Next.js 16 · App Router · Tailwind v4 · i18n PT/EN · Painel Admin · SEO Avançado**

[**🌐 core-code-landing.vercel.app**](https://core-code-landing.vercel.app/) · [**📦 npm do CoreCode**](https://www.npmjs.com/package/@estevamsl/corecode) · [**⭐ CLI no GitHub**](https://github.com/estevam5s/CoreCode) · [**🧩 VS Code**](https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode)

</div>

---

## Visão geral

**Core-Landing** é o site oficial do [CoreCode](https://github.com/estevam5s/CoreCode), agente de IA multi-modelo para terminal. Construído com Next.js 16 App Router, Tailwind CSS v4, Framer Motion e um sistema de internacionalização (i18n) PT/EN sem dependências externas.

### Funcionalidades do site

| Funcionalidade | Detalhes |
|---|---|
| **i18n PT/EN** | React Context + `localStorage`, toggle na navbar |
| **Instalar via npm/curl** | Toggle `npm / curl` no hero, how-it-works e CTA |
| **Canvas Wave Animation** | Linhas sinusoidais que seguem o cursor no Hero |
| **SpotlightCard** | Gradiente radial seguindo o mouse nos feature cards |
| **FlickeringGrid** | Grid de pontos animados renderizando "CoreCode" no footer |
| **Seção VS Code** | Mockup interativo da extensão com seletor de modelos real |
| **Painel Admin** | Dashboard em `/admin` com métricas de downloads curl/npm |
| **Rastreamento curl** | API + ping do `install.sh` para contabilizar instalações |
| **SEO completo** | JSON-LD, OG image dinâmica, sitemap, robots.txt, web manifest |
| **Supabase** | Auth + RLS + service_role para o painel admin |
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
│   ├── layout.tsx                   # Root layout — metadata, JSON-LD, viewport
│   ├── page.tsx                     # Homepage (/)
│   ├── globals.css                  # Tailwind + animações customizadas
│   ├── sitemap.ts                   # Sitemap dinâmico (/sitemap.xml)
│   ├── robots.ts                    # robots.txt gerado (/robots.txt)
│   ├── og/route.tsx                 # OG image dinâmica via @vercel/og (Edge)
│   ├── _sections/
│   │   ├── HeroSection.tsx          # Hero + canvas wave + partículas + install toggle
│   │   ├── FeaturesSection.tsx      # Grid 9 cards com SpotlightCard
│   │   ├── HowItWorksSection.tsx    # 3 passos com MiniTerminal
│   │   ├── ProvidersSection.tsx     # Cards dos 10+ provedores FREE/LOCAL/PAID
│   │   ├── VscodeSection.tsx        # Mockup interativo da extensão VS Code
│   │   ├── PricingSection.tsx       # Planos Free / Pro com tabela comparativa
│   │   └── CtaSection.tsx           # CTA final com toggle npm/curl
│   ├── api/
│   │   ├── track-curl/route.ts      # GET + POST para rastrear instalações curl
│   │   └── npm-stats/route.ts       # Proxy para API do npm downloads
│   ├── admin/
│   │   ├── login/page.tsx           # Login Supabase Auth (split-screen)
│   │   └── dashboard/page.tsx       # Dashboard 3 abas: geral / curl / npm
│   ├── docs/
│   │   └── page.tsx                 # Documentação técnica (/docs)
│   ├── pricing/
│   │   └── page.tsx                 # Preços detalhados (/pricing)
│   └── providers/
│       └── page.tsx                 # Provedores de IA (/providers)
├── components/
│   ├── Navbar.tsx                   # Navbar fixa — logo, links, VS Code, LanguageToggle
│   ├── Footer.tsx                   # Rodapé — 4 colunas + FlickeringGrid "CoreCode"
│   ├── Terminal.tsx                 # Simulador terminal (Terminal + MiniTerminal)
│   ├── CopyButton.tsx               # Botão copiar com rastreamento curl
│   ├── LanguageToggle.tsx           # Toggle PT | EN
│   └── ui/
│       ├── canvas.tsx               # Canvas wave animation (Hero background)
│       ├── spotlight-card.tsx       # Gradiente radial no hover (Features)
│       └── flickering-grid.tsx      # Grid de pontos animados (Footer)
├── contexts/
│   └── LanguageContext.tsx          # Contexto de idioma + hook useLanguage()
├── lib/
│   ├── i18n.ts                      # Todas as strings PT e EN
│   ├── supabase.ts                  # Client-side Supabase client
│   ├── supabase-server.ts           # Server-side com service_role key
│   └── utils.ts                     # cn() helper (clsx + tailwind-merge)
├── middleware.ts                    # Proteção de rotas /admin/dashboard
├── supabase/
│   └── schema.sql                   # DDL: curl_downloads, page_views, views, funções
└── public/
    ├── corecode-cli.png             # Ícone principal CoreCode (PNG)
    ├── icon.svg                     # Favicon SVG
    ├── og-image.svg                 # OG image estática (1200×630)
    ├── docs-banner.svg              # Banner documentação
    └── site.webmanifest             # PWA manifest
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
| `/` | Hero → Features → How It Works → Providers → **VS Code** → Pricing → CTA | Static |
| `/docs` | Sidebar + documentação técnica completa com CodeBlock | Static |
| `/pricing` | Tabela comparativa Free / Pro / Enterprise | Static |
| `/providers` | Detalhes de cada provedor: modelos, chave, links | Static |
| `/admin/login` | Login com Supabase Auth | Client |
| `/admin/dashboard` | Dashboard de métricas curl/npm (protegido) | Client |
| `/api/track-curl` | GET + POST — rastrear instalações via curl | Edge |
| `/api/npm-stats` | Proxy npm downloads API | Server |
| `/og` | OG image dinâmica via @vercel/og | Edge |
| `/sitemap.xml` | Sitemap automático com 7 rotas | Server |
| `/robots.txt` | robots.txt — bloqueia /admin e /api | Server |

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

## Painel Admin

O site inclui um painel de administração em `/admin` com rastreamento de downloads.

### Acesso

```
/admin/login      → login com email + senha (Supabase Auth)
/admin/dashboard  → métricas (protegido por middleware)
```

### Métricas disponíveis

| Métrica | Fonte | Atualização |
|---|---|---|
| Downloads curl (total) | Supabase `curl_downloads` | Tempo real |
| Downloads curl (hoje) | View `daily_curl_downloads` | A cada 60s |
| Downloads curl (semana) | View `weekly_curl_downloads` | A cada 60s |
| Downloads npm (dia) | npmjs.com API | A cada 60s |
| Downloads npm (semana) | npmjs.com API | A cada 60s |
| Downloads npm (mês) | npmjs.com API | A cada 60s |
| Gráfico 30 dias | npmjs.com range API | A cada 60s |

### Rastreamento curl

O rastreamento de instalações via `curl ... | sh` usa duas estratégias:

1. **Botão de cópia** (`CopyButton.tsx`) — ao copiar o comando curl, dispara um `POST /api/track-curl`
2. **script `install.sh`** — o script pinga `GET /api/track-curl` em background ao ser executado:

```sh
track_install() {
  curl -s --max-time 5 \
    -A "CoreCode-installer/1.0 (sh)" \
    "https://core-code-landing.vercel.app/api/track-curl" \
    >/dev/null 2>&1 || true
}
# chamado em background: track_install &
```

### Schema Supabase

```sql
-- Tabela principal
CREATE TABLE curl_downloads (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  ip         text,
  user_agent text,
  referrer   text,
  country    text
);

-- Views analíticas
CREATE VIEW daily_curl_downloads  AS SELECT count(*) FROM curl_downloads WHERE created_at >= now() - interval '1 day';
CREATE VIEW weekly_curl_downloads AS SELECT count(*) FROM curl_downloads WHERE created_at >= now() - interval '7 days';

-- Função de estatísticas
CREATE FUNCTION get_curl_stats() RETURNS json AS $$
  SELECT json_build_object(
    'total', count(*),
    'today', count(*) FILTER (WHERE created_at >= now() - interval '1 day'),
    'week',  count(*) FILTER (WHERE created_at >= now() - interval '7 days'),
    'month', count(*) FILTER (WHERE created_at >= now() - interval '30 days')
  ) FROM curl_downloads;
$$ LANGUAGE sql;
```

---

## SEO e metadados

O site usa uma estratégia avançada de SEO com múltiplas camadas:

### JSON-LD Structured Data

4 blocos em `app/layout.tsx`:

```json
// SoftwareApplication
{ "@type": "SoftwareApplication", "name": "CoreCode", "applicationCategory": "DeveloperApplication" }

// WebSite com SearchAction
{ "@type": "WebSite", "potentialAction": { "@type": "SearchAction" } }

// BreadcrumbList
{ "@type": "BreadcrumbList", "itemListElement": [...] }

// FAQPage
{ "@type": "FAQPage", "mainEntity": [...5 perguntas...] }
```

### OG Image dinâmica

Gerada via `app/og/route.tsx` com Edge Runtime (`@vercel/og`):

```
/og                    → imagem padrão 1200×630
/og?title=Docs         → imagem customizada para página de docs
/og?title=Pricing&sub= → imagem para pricing
```

### Sitemap

`app/sitemap.ts` gera `/sitemap.xml` com 7 rotas, prioridades e `changeFrequency`.

### Security Headers

Configurados em `next.config.ts`:
- `Strict-Transport-Security` (HSTS)
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- Cache imutável de 1 ano para assets estáticos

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

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# npm tracking
NPM_API_KEY=npm_...
NPM_PACKAGE=@estevamsl/corecode

# AbacatePay (pagamentos — opcional)
ABACATEPAY_TOKEN=abc_dev_...
ABACATEPAY_WEBHOOK_SECRET=seu_secret
```

---

## Extensão VS Code

Este site inclui uma seção dedicada (`VscodeSection`) para a extensão oficial do CoreCode no VS Code:

- Mockup interativo do painel de chat com seletor de modelos real
- 8 abas de providers com modelos e badges reais
- Link direto para o Marketplace: `corecodecli.corecode-vscode`
- Install command: `ext install corecodecli.corecode-vscode`

[→ Ver extensão no Marketplace](https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode)

---

## Autor

Criado por **Estevam Souza**

- GitHub: [@estevam5s](https://github.com/estevam5s)
- CLI: [npmjs.com/package/@estevamsl/corecode](https://www.npmjs.com/package/@estevamsl/corecode)
- Extensão VS Code: [corecodecli.corecode-vscode](https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode)
- Site: [core-code-landing.vercel.app](https://core-code-landing.vercel.app/)

---

## Licença

MIT © [Estevam Souza](https://github.com/estevam5s)

---

<div align="center">

**[⬆ Voltar ao topo](#corecode--landing-page-oficial)**

Feito com ❤️ por [Estevam Souza](https://github.com/estevam5s)

</div>
