import { ImageResponse } from "next/og";
import { SocialImage } from "./_og/SocialImage";

export const alt = "CoreCode — CLI de IA para Desenvolvedores";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <SocialImage
        title="CLI de IA para Desenvolvedores"
        subtitle="Qualquer modelo. Toda ferramenta. Zero limites. Open source com Groq, OpenAI, Gemini, Anthropic, Ollama e 348+ modelos via OpenRouter."
      />
    ),
    size
  );
}
