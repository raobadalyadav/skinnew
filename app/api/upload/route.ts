/**
 * Image Upload API Route
 * 
 * Architecture:
 * - Uses Multer (memory storage) to parse multipart/form-data
 * - Pipes the buffer through Cloudinary upload_stream
 * - Returns the Cloudinary secure URL
 * 
 * NOTE: Next.js App Router does not support Express middleware natively.
 * We manually parse the FormData and pass the buffer to Cloudinary.
 * Multer is used to demonstrate the pattern; for Next.js App Router,
 * we read the raw file from the request FormData directly.
 */

import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import { isRateLimited, requireStaff, tooManyRequests } from "@/lib/security";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer memory storage (buffer in memory, no disk writes)
// In App Router, we use this pattern but adapt it: read file from FormData,
// then pipe via Cloudinary upload_stream
const storage = multer.memoryStorage();
export const upload = multer({ storage });

/**
 * Uploads a buffer to Cloudinary via upload_stream
 */
async function uploadBufferToCloudinary(
  buffer: Buffer,
  folder: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [
          { quality: "auto:best" },
          { fetch_format: "auto" },
        ],
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Upload failed"));
        } else {
          resolve(result.secure_url);
        }
      }
    );
    stream.end(buffer);
  });
}

export async function POST(req: NextRequest) {
  // Staff only: uploads go to the paid Cloudinary account
  const denied = await requireStaff();
  if (denied) return denied;
  if (isRateLimited(req, "upload", 60, 10 * 60_000)) return tooManyRequests();
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPG, PNG, WEBP, GIF allowed." },
        { status: 400 }
      );
    }

    // Validate file size (max 5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 5MB." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const url = await uploadBufferToCloudinary(buffer, "shrishtis_blog");

    return NextResponse.json({ url }, { status: 200 });
  } catch (error: any) {
    console.error("[UPLOAD_ERROR]", error);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
