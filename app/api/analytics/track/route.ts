import { NextRequest, NextResponse } from "next/server";
import { Analytics } from "@/models/Analytics";
import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    
    // Parse user agent to get basic device type
    const ua = body.userAgent?.toLowerCase() || "";
    let deviceType = "Desktop";
    if (ua.includes("mobile") || ua.includes("android") || ua.includes("iphone")) {
      deviceType = "Mobile";
    } else if (ua.includes("tablet") || ua.includes("ipad")) {
      deviceType = "Tablet";
    }

    const analyticsData = {
      ipAddress: body.ipAddress || "Unknown",
      userAgent: body.userAgent,
      deviceType,
      referrer: body.referrer || "Direct",
      url: body.url,
      pathname: body.pathname,
      utmSource: body.utmSource,
      utmMedium: body.utmMedium,
      utmCampaign: body.utmCampaign,
    };

    await Analytics.create(analyticsData);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error: any) {
    console.error("Analytics Tracking Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
