import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { SocialImage } from "../_og/SocialImage";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "CLI de IA para Desenvolvedores";
  const sub = searchParams.get("sub") ?? "Qualquer modelo. Toda ferramenta. Zero limites.";
  const eyebrow = searchParams.get("eyebrow") ?? "OPEN SOURCE | CLI DE IA";

  return new ImageResponse(
    <SocialImage title={title} subtitle={sub} eyebrow={eyebrow} />,
    {
      width: 1200,
      height: 630,
    }
  );
}
