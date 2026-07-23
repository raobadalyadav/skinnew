import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Service from "@/models/Service";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const signatureOnly = searchParams.get("signature") === "true";
    const category = searchParams.get("category");
    const signatureCategory = searchParams.get("signatureCategory");
    
    // Pagination parameters
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = { isActive: true };
    if (signatureOnly) filter.isSignature = true;
    if (category && category !== "all") filter.category = category;
    if (signatureCategory) filter.signatureCategory = signatureCategory;

    // Fetch total items for pagination
    const totalItems = await Service.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / limit);

    // Fetch paginated services
    const services = await Service.find(filter)
      .sort({ order: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    return NextResponse.json({
      data: services,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems
      }
    });
  } catch (error) {
    console.error("[SERVICES_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}
