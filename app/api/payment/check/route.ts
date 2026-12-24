import { NextRequest, NextResponse } from "next/server";

const ABACATE_API = "https://api.abacatepay.com";

export async function GET(request: NextRequest) {
  const token = process.env.ABACATEPAY_TOKEN;
  const id = request.nextUrl.searchParams.get("id");

  if (!token) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }

  try {
    const res = await fetch(`${ABACATE_API}/v1/pixQrCode/check?id=${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      // no-cache to always get fresh status
      cache: "no-store",
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Check failed." }, { status: 502 });
  }
}
