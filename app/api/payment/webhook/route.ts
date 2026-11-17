import { NextResponse } from "next/server";
import { isValidWebhookAuth, syncPayment } from "@/lib/phonepe";

// PhonePe → us. The body only tells us which order changed; syncPayment re-reads the real
// state from PhonePe, so a forged or replayed body can't mark anything paid.
export async function POST(req: Request) {
  if (!isValidWebhookAuth(req.headers.get("authorization"))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const id = body?.payload?.merchantOrderId;
  if (typeof id === "string" && /^SBS-[a-f\d]{24}$/i.test(id)) {
    try {
      await syncPayment(id);
    } catch (e) {
      console.error("[PHONEPE_WEBHOOK]", e);
      return NextResponse.json({ ok: false }, { status: 500 }); // let PhonePe retry
    }
  }
  return NextResponse.json({ ok: true });
}
