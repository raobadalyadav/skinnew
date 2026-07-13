import { NextRequest, NextResponse } from "next/server";
import { Newsletter } from "@/models/Newsletter";
import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ success: false, message: "Valid email address is required" }, { status: 400 });
    }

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
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, subscribers }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
