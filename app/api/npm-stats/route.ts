import { NextResponse } from "next/server";

const PKG = process.env.NPM_PACKAGE ?? "@estevamsl/corecode";

async function fetchNpm(period: string) {
  const url = `https://api.npmjs.org/downloads/point/${period}/${encodeURIComponent(PKG)}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return 0;
  const data = await res.json();
  return (data.downloads as number) ?? 0;
}

async function fetchRange(period: string) {
  const url = `https://api.npmjs.org/downloads/range/${period}/${encodeURIComponent(PKG)}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.downloads as { day: string; downloads: number }[]) ?? [];
}

export async function GET() {
  try {
    const [lastDay, lastWeek, lastMonth, last3Months, allTime, rangeLast30] =
      await Promise.all([
        fetchNpm("last-day"),
        fetchNpm("last-week"),
        fetchNpm("last-month"),
        fetchNpm("last-month"), // npm only supports last-day/week/month for point
        fetchNpm("2000-01-01:2100-01-01").catch(() => 0),
        fetchRange("last-month"),
      ]);

    return NextResponse.json({
      package: PKG,
      downloads: {
        lastDay,
        lastWeek,
        lastMonth,
        last3Months,
        allTime,
      },
      chart: rangeLast30,
    });
  } catch (e) {
    console.error("npm-stats error:", e);
    return NextResponse.json({ error: "Failed to fetch npm stats" }, { status: 500 });
  }
}
