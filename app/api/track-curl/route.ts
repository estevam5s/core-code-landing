import { NextRequest, NextResponse } from "next/server";
import { registerCurlDownload } from "@/lib/curl-downloads";

async function trackDownload(req: NextRequest) {
  const error = await registerCurlDownload(req);
  if (error) {
    console.error("track-curl insert error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// Legacy endpoint kept for compatibility
export async function GET(req: NextRequest) {
  try {
    return await trackDownload(req);
  } catch (e) {
    console.error("track-curl GET error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

// Reserved for explicit client-side events if needed in the future
export async function POST(req: NextRequest) {
  try {
    return await trackDownload(req);
  } catch (e) {
    console.error("track-curl POST error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
