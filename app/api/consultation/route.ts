import { NextResponse } from "next/server";
import { consultationSchema as schema, FIELD_MESSAGES } from "@/lib/consultation-schema";
import dbConnect from "@/lib/db";
import { Consultation } from "@/models/Consultation";
import Service, { type IService, type IServiceVariant } from "@/models/Service";
import { isRateLimited, tooManyRequests } from "@/lib/security";
import { CONSULTATION_FEE, PAYMENT_RETURN_ORIGIN, createPayment, orderToken } from "@/lib/phonepe";

export async function POST(req: Request) {
  if (isRateLimited(req, "consultation", 5, 10 * 60_000)) return tooManyRequests();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    const message = FIELD_MESSAGES[field] ?? "Please fill in all required fields.";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }

  try {
    await dbConnect();
    const { pay, ...v } = parsed.data;
    const c = new Consultation({ ...v, variantSessions: v.variantSessions || null, variantPrice: v.variantPrice || null });

    if (!pay) {
      await c.save();
      return NextResponse.json(
        { success: true, message: "Your consultation request has been received. Our team will contact you shortly." },
        { status: 201 }
      );
    }

    // Price comes from the server/DB only; the client's variantPrice is display-only
    let amount = CONSULTATION_FEE;
    if (pay === "package") {
      const service = v.serviceId ? await Service.findOne({ _id: v.serviceId, isActive: true }).lean<IService>() : null;
      const variant = service?.isCustomPricing
        ? undefined
        : service?.variants.find((x: IServiceVariant) => x.name === v.variantName && (x.area ?? "") === (v.variantArea ?? ""));
      if (!variant || !(variant.price > 0)) {
        return NextResponse.json({ success: false, message: "This package can't be paid online. Please book a consultation instead." }, { status: 400 });
      }
      amount = variant.price;
      c.variantPrice = variant.price;
    }

    c.paymentPurpose = pay;
    c.paymentAmount = amount;
    c.paymentOrderId = `SBS-${c._id}`;
    c.paymentState = "PENDING";
    await c.save(); // the lead is kept even if PhonePe is unreachable

    const { redirectUrl } = await createPayment({
      merchantOrderId: c.paymentOrderId,
      amountInr: amount,
      redirectUrl: `${PAYMENT_RETURN_ORIGIN}/payment/status?order=${c.paymentOrderId}&t=${orderToken(c.paymentOrderId)}`,
      udf1: pay,
    });
    if (!redirectUrl) throw new Error("PhonePe returned no redirectUrl");
    return NextResponse.json({ success: true, redirectUrl }, { status: 201 });
  } catch (error) {
    console.error("Consultation Submission Error:", error);
    return NextResponse.json({ success: false, message: "Something went wrong. Please try again later." }, { status: 500 });
  }
}
