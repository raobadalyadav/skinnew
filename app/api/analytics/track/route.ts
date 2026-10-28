import { NextRequest, NextResponse } from "next/server";
import { Analytics } from "@/models/Analytics";
import mongoose from "mongoose";
import { trackKey, TRACK_KEY_HEADER } from "@/lib/track-key";

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : undefined);

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export async function POST(req: NextRequest) {
  // Only our proxy may write analytics: a public endpoint let anyone flood it, and the cleanup
  // below would then delete the real records.
  if (req.headers.get(TRACK_KEY_HEADER) !== (await trackKey())) {
    return NextResponse.json({ success: false }, { status: 403 });
  }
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
      ipAddress: clip(body.ipAddress, 64) || "Unknown",
      userAgent: clip(body.userAgent, 512),
      deviceType,
      os,
      browser,
      referrer: clip(body.referrer, 512) || "Direct",
      url: clip(body.url, 1024),
      pathname: clip(body.pathname, 512),
      utmSource: clip(body.utmSource, 120),
      utmMedium: clip(body.utmMedium, 120),
      utmCampaign: clip(body.utmCampaign, 120),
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
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
