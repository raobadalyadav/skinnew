import { NextResponse } from "next/server";
import { consultationSchema as schema, FIELD_MESSAGES } from "@/lib/consultation-schema";
import dbConnect from "@/lib/db";
import { Consultation } from "@/models/Consultation";
import { isRateLimited, tooManyRequests } from "@/lib/security";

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
    const v = parsed.data;
    await Consultation.create({ ...v, variantSessions: v.variantSessions || null, variantPrice: v.variantPrice || null });
    return NextResponse.json(
      { success: true, message: "Your consultation request has been received. Our team will contact you shortly." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Consultation Submission Error:", error);
    return NextResponse.json({ success: false, message: "Something went wrong. Please try again later." }, { status: 500 });
  }
}
