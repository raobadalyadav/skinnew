import { NextRequest, NextResponse } from "next/server";
import { Page } from "@/models/Page";
import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const pages = await Page.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, pages }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { title, slug, content, seoTitle, seoDescription, isActive } = await req.json();

    if (!title || !slug || !content) {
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
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
