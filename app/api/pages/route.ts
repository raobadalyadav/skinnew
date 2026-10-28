import { NextRequest, NextResponse } from "next/server";
import { Page } from "@/models/Page";
import mongoose from "mongoose";
import { requireStaff } from "@/lib/security";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export async function GET(req: NextRequest) {
  const denied = await requireStaff();
  if (denied) return denied;
  try {
    await connectDB();
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    const [pages, totalCount] = await Promise.all([
      Page.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Page.countDocuments()
    ]);
    const totalPages = Math.ceil(totalCount / limit) || 1;

    return NextResponse.json({ 
      success: true, 
      pages, 
      meta: { currentPage: page, totalPages, totalCount } 
    }, { status: 200 });
  } catch (error: any) {
    console.error("[PAGES_API_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireStaff();
  if (denied) return denied;
  try {
    await connectDB();
    const { title, slug, content, seoTitle, seoDescription, isActive } = await req.json();

    if (typeof title !== "string" || typeof slug !== "string" || typeof content !== "string" || !title || !slug || !content) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    const existingPage = await Page.findOne({ slug });
    if (existingPage) {
      return NextResponse.json({ success: false, message: "A page with this slug already exists" }, { status: 400 });
    }

    const newPage = await Page.create({
      title,
      slug,
      content,
      seoTitle,
      seoDescription,
      isActive: isActive !== undefined ? isActive : true,
    });

    return NextResponse.json({ success: true, page: newPage }, { status: 201 });
  } catch (error: any) {
    console.error("[PAGES_API_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}
