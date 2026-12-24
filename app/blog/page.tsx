import type { Metadata } from "next";
import { BlogPageContent } from "./_components/BlogPageContent";

export const metadata: Metadata = {
  title: "Blog — CoreCode",
  description:
    "Artigos, tutoriais e novidades sobre CoreCode, IA generativa, CLIs e desenvolvimento com modelos de linguagem. Groq, OpenAI, Gemini e mais.",
  openGraph: {
    title: "Blog — CoreCode",
    description: "Tutoriais e artigos sobre IA, CLIs e desenvolvimento com LLMs.",
    images: [{ url: "/og?title=Blog&sub=Tutoriais+e+novidades+sobre+IA+e+CLIs", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — CoreCode",
    images: ["/og?title=Blog&sub=Tutoriais+e+novidades+sobre+IA+e+CLIs"],
  },
};

export default function BlogPage() {
  return <BlogPageContent />;
}
