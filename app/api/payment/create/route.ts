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
        amount: 300, // R$ 3,00 em centavos
        expiresIn: 1800, // 30 minutos
        description: "CoreCode CLI — Instalação via curl",
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error ?? "Failed to create payment." },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Payment service unavailable." },
      { status: 502 }
    );
  }
}
