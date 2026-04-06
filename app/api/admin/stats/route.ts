import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

export async function GET(req: NextRequest) {
  // Verify admin session via cookie
  const token = req.cookies.get("sb-access-token")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServerClient();

  // Verify token
  const { data: { user }, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Fetch curl stats
  const { data: curlTotal } = await supabase
    .from("curl_downloads")
    .select("id", { count: "exact", head: true });

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
  const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const monthStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const [
    { count: curlToday },
    { count: curlWeek },
    { count: curlMonth },
    { data: curlChart },
    { data: recentCurls },
  ] = await Promise.all([
    supabase.from("curl_downloads").select("*", { count: "exact", head: true }).gte("created_at", todayStart),
    supabase.from("curl_downloads").select("*", { count: "exact", head: true }).gte("created_at", weekStart),
    supabase.from("curl_downloads").select("*", { count: "exact", head: true }).gte("created_at", monthStart),
    supabase.from("curl_downloads").select("created_at").gte("created_at", monthStart).order("created_at", { ascending: true }),
    supabase.from("curl_downloads").select("*").order("created_at", { ascending: false }).limit(10),
  ]);

  // Build daily chart from raw data
  const dailyMap: Record<string, number> = {};
  (curlChart ?? []).forEach((row: { created_at: string }) => {
    const day = row.created_at.slice(0, 10);
    dailyMap[day] = (dailyMap[day] ?? 0) + 1;
  });
  const curlDailyChart = Object.entries(dailyMap).map(([day, count]) => ({ day, count }));

  return NextResponse.json({
    curl: {
      total: curlTotal ?? 0,
      today: curlToday ?? 0,
      week: curlWeek ?? 0,
      month: curlMonth ?? 0,
      chart: curlDailyChart,
      recent: recentCurls ?? [],
    },
  });
}
