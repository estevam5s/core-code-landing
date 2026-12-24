import { NextRequest } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

export async function registerCurlDownload(req: NextRequest) {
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

  return error;
}
