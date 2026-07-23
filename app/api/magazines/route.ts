import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import connectDB from "@/lib/db";
import Magazine from "@/models/Magazine";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
  try {
    await connectDB();
    const magazines = await Magazine.find({ isActive: true }).sort({ order: 1 }).lean();

    const buildPageUrl = (publicId: string, page: number, width: number) =>
      cloudinary.url(publicId, {
        resource_type: "image",
        format: "jpg",
        page,
        transformation: [{ width, crop: "limit", quality: "auto:good" }],
      });

    const data = magazines.map((m: any) => ({
      _id: m._id.toString(),
      title: m.title,
      issue: m.issue,
      description: m.description,
      pdfUrl: m.pdfUrl,
      pageCount: m.pageCount,
      coverImage: buildPageUrl(m.cloudinaryPublicId, 1, 900),
      pages: Array.from({ length: m.pageCount }, (_, i) => buildPageUrl(m.cloudinaryPublicId, i + 1, 1400)),
    }));

    return NextResponse.json({ data });
  } catch (error) {
    console.error("[MAGAZINES_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch magazines" }, { status: 500 });
  }
}
