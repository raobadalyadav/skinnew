import { v2 as cloudinary } from "cloudinary";
import connectDB from "@/lib/db";
import Magazine from "@/models/Magazine";

// Read-only magazine list for v2 — same cover-image URL scheme as v1's /api/magazines.
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface V2Magazine {
  id: string;
  title: string;
  issue: string;
  description: string;
  pdfUrl: string;
  pageCount: number;
  cover: string;
}

export async function getMagazines(): Promise<V2Magazine[]> {
  await connectDB();
  const docs = await Magazine.find({ isActive: true }).sort({ order: 1 }).lean<
    { _id: unknown; title: string; issue: string; description?: string; pdfUrl: string; pageCount: number; cloudinaryPublicId: string }[]
  >();
  return docs.map((m) => ({
    id: String(m._id),
    title: m.title,
    issue: m.issue,
    description: m.description ?? "",
    pdfUrl: m.pdfUrl,
    pageCount: m.pageCount,
    cover: cloudinary.url(m.cloudinaryPublicId, {
      resource_type: "image", format: "jpg", page: 1, secure: true,
      transformation: [{ width: 900, crop: "limit", quality: "auto:good" }],
    }),
  }));
}
