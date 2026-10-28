import { NextRequest, NextResponse } from "next/server";
import { Page } from "@/models/Page";
import mongoose from "mongoose";
import { requireStaff } from "@/lib/security";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const denied = await requireStaff();
  if (denied) return denied;
  try {
    const { slug } = await params;
    await connectDB();
    const page = await Page.findOne({ slug });

    if (!page) {
      return NextResponse.json({ success: false, message: "Page not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, page }, { status: 200 });
  } catch (error: any) {
    console.error("[PAGES_API_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const denied = await requireStaff();
  if (denied) return denied;
  try {
    const { slug } = await params;
    await connectDB();
    const body = await req.json();
    // Only editable fields — never let the request body set arbitrary keys
    const { title, slug: newSlug, content, seoTitle, seoDescription, isActive } = body ?? {};
    const update = Object.fromEntries(
      Object.entries({ title, slug: newSlug, content, seoTitle, seoDescription, isActive })
        .filter(([, v]) => v !== undefined && (typeof v === "string" || typeof v === "boolean"))
    );

    const updatedPage = await Page.findOneAndUpdate({ slug }, update, { new: true, runValidators: true });

    if (!updatedPage) {
      return NextResponse.json({ success: false, message: "Page not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, page: updatedPage }, { status: 200 });
  } catch (error: any) {
    console.error("[PAGES_API_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const denied = await requireStaff();
  if (denied) return denied;
  try {
    const { slug } = await params;
    await connectDB();
    
    const deletedPage = await Page.findOneAndDelete({ slug });

    if (!deletedPage) {
      return NextResponse.json({ success: false, message: "Page not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Page deleted successfully" }, { status: 200 });
  } catch (error: any) {
    console.error("[PAGES_API_ERROR]", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}
