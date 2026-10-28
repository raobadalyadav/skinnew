import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Newsletter } from "@/models/Newsletter";
import mongoose from "mongoose";
import { isRateLimited, requireStaff, tooManyRequests } from "@/lib/security";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

// A string email only — an object here (e.g. {"$ne": null}) would otherwise reach the Mongo query
const schema = z.object({ email: z.email().max(254).transform((e) => e.toLowerCase()) });

export async function POST(req: NextRequest) {
  if (isRateLimited(req, "newsletter", 5, 10 * 60_000)) return tooManyRequests();
  try {
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ success: false, message: "Valid email address is required" }, { status: 400 });
    }
    const { email } = parsed.data;
    await connectDB();

    const existingSubscriber = await Newsletter.findOne({ email });
    if (existingSubscriber) {
      if (!existingSubscriber.isActive) {
        existingSubscriber.isActive = true;
        await existingSubscriber.save();
        return NextResponse.json({ success: true, message: "Successfully resubscribed to the newsletter!" }, { status: 200 });
      }
      return NextResponse.json({ success: false, message: "You are already subscribed to our newsletter." }, { status: 400 });
    }

    await Newsletter.create({ email });
    return NextResponse.json({ success: true, message: "Successfully subscribed to the newsletter!" }, { status: 201 });
  } catch (error) {
    console.error("[NEWSLETTER_POST_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong. Please try again later." }, { status: 500 });
  }
}

// Subscriber list — staff only (was public)
export async function GET() {
  const denied = await requireStaff();
  if (denied) return denied;
  try {
    await connectDB();
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, subscribers }, { status: 200 });
  } catch (error) {
    console.error("[NEWSLETTER_GET_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}
