import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

async function trackDownload(req: NextRequest) {
  const supabase = createServerClient();

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const { error } = await supabase.from("curl_downloads").insert({
    ip,
    user_agent: req.headers.get("user-agent") || null,
    referrer: req.headers.get("referer") || null,
  });

  if (error) {
    console.error("track-curl insert error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// Called by install.sh (curl -s GET request)
export async function GET(req: NextRequest) {
  try {
    return await trackDownload(req);
  } catch (e) {
    console.error("track-curl GET error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

// Called by CopyButton on the website
export async function POST(req: NextRequest) {
  try {
    return await trackDownload(req);
  } catch (e) {
    console.error("track-curl POST error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
