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
    if (ua.includes("mobile") || ua.includes("android") || ua.includes("iphone") || ua.includes("ipod")) {
      deviceType = "Mobile";
    } else if (ua.includes("tablet") || ua.includes("ipad")) {
      deviceType = "Tablet";
    }

    let os = "Unknown OS";
    if (ua.includes("windows")) os = "Windows";
    else if (ua.includes("macintosh") || ua.includes("mac os x")) os = "macOS";
    else if (ua.includes("android")) os = "Android";
    else if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ipod")) os = "iOS";
    else if (ua.includes("linux")) os = "Linux";

    let browser = "Unknown Browser";
    if (ua.includes("edg")) browser = "Edge";
    else if (ua.includes("opr") || ua.includes("opera")) browser = "Opera";
    else if (ua.includes("chrome") || ua.includes("crios")) browser = "Chrome";
    else if (ua.includes("safari") && !ua.includes("chrome")) browser = "Safari";
    else if (ua.includes("firefox") || ua.includes("fxios")) browser = "Firefox";

    const analyticsData = {
      ipAddress: body.ipAddress || "Unknown",
      userAgent: body.userAgent,
      deviceType,
      os,
      browser,
      referrer: body.referrer || "Direct",
      url: body.url,
      pathname: body.pathname,
      utmSource: body.utmSource,
      utmMedium: body.utmMedium,
      utmCampaign: body.utmCampaign,
    };

    await Analytics.create(analyticsData);

    // Auto-cleanup: keep only 50 pages (2500 records) max to prevent DB bloat
    const MAX_RECORDS = 2500;
    const cutoffRecord = await Analytics.find().sort({ createdAt: -1 }).skip(MAX_RECORDS).limit(1).select('_id');
    if (cutoffRecord.length > 0) {
      await Analytics.deleteMany({ _id: { $lte: cutoffRecord[0]._id } });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error: any) {
    console.error("Analytics Tracking Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
