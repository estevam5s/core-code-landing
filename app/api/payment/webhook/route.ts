import { NextRequest, NextResponse } from "next/server";

// AbacatePay webhook — available events: billing.paid, billing.disputed, withdraw.done, withdraw.failed
export async function POST(request: NextRequest) {
  const secret = process.env.ABACATEPAY_WEBHOOK_SECRET;

  const urlSecret = request.nextUrl.searchParams.get("secret");
  const headerSecret = request.headers.get("x-webhook-secret");

  if (secret && urlSecret !== secret && headerSecret !== secret) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const event = body?.event as string | undefined;
    const data = body?.data;

    console.log("[AbacatePay webhook]", event, JSON.stringify(data, null, 2));

    switch (event) {
      case "billing.paid":
        // Payment confirmed — add server-side logic here (DB, email, etc.)
        console.log("[AbacatePay] billing paid:", data?.id);
        break;

      case "billing.disputed":
        console.log("[AbacatePay] billing disputed:", data?.id);
        break;

      case "withdraw.done":
        console.log("[AbacatePay] withdraw done:", data?.id);
        break;

      case "withdraw.failed":
        console.log("[AbacatePay] withdraw failed:", data?.id);
        break;

      default:
        console.log("[AbacatePay] unknown event:", event);
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}
