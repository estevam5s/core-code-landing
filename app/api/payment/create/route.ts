import { NextResponse } from "next/server";

const ABACATE_API = "https://api.abacatepay.com";

export async function POST() {
  const token = process.env.ABACATEPAY_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: "Payment gateway not configured." },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(`${ABACATE_API}/v1/pixQrCode/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: 300,       // R$ 3,00 em centavos
        expiresIn: 1800,   // 30 minutos
        description: "CoreCode CLI — Instalação via curl",
      }),
    });

    const data = await res.json();

    // Log full response to understand the shape (check server logs)
    console.log("[AbacatePay create] status:", res.status);
    console.log("[AbacatePay create] response:", JSON.stringify(data, null, 2));

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error ?? data?.message ?? "Failed to create payment." },
        { status: res.status }
      );
    }

    // Normalize: AbacatePay may wrap in { data: { ... } } or return directly
    const payload = data?.data ?? data;

    // Map all possible field names for the PIX code and QR base64
    const normalized = {
      id:            payload.id,
      brCode:        payload.brCode ?? payload.pixCode ?? payload.qrCode ?? payload.emv ?? "",
      qrCodeBase64:  payload.brCodeBase64 ?? payload.qrCodeBase64 ?? payload.pixQrCode ?? payload.qrCodeImage ?? null,
      expiresAt:     payload.expiresAt ?? payload.expireAt ?? payload.expirationDate ?? null,
      status:        payload.status ?? "PENDING",
    };

    console.log("[AbacatePay create] normalized:", JSON.stringify(normalized, null, 2));

    return NextResponse.json(normalized);
  } catch (err) {
    console.error("[AbacatePay create] error:", err);
    return NextResponse.json(
      { error: "Payment service unavailable." },
      { status: 502 }
    );
  }
}
