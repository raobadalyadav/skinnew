import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import connectDB from "@/lib/db";
import Service from "@/models/Service";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function uploadLocalToCloudinary(localPath: string, publicId: string): Promise<string> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      localPath,
      {
        public_id: publicId,
        folder: "skinbysristy/services",
        overwrite: false,
        resource_type: "image",
        transformation: [{ quality: "auto:best" }, { fetch_format: "auto" }],
      },
      (error, result) => {
        if (error || !result) reject(error || new Error("Upload failed"));
        else resolve(result.secure_url);
      }
    );
  });
}

// Seed data — top 5 signature therapies + full list
const SEED_SERVICES = [
  // ─────────────────────────── SIGNATURE TOP 5 ───────────────────────────
  {
    name: "Vegan Stem Cell IV Drip",
    slug: "vegan-stem-cell-iv-drip",
    tagline: "Premium regenerative intravenous wellness for cellular vitality.",
    description:
      "A premium regenerative intravenous wellness therapy designed to support cellular vitality, skin rejuvenation, healthy ageing, and overall wellness. Delivers a curated blend of regenerative nutrients, antioxidants, amino acids, and plant-derived stem cell actives directly into the bloodstream.",
    category: "iv-therapy",
    gender: "all",
    price: 100000,
    priceLabel: "₹1,00,000 / Session",
    duration: "25–30 Minutes",
    sessions: "Personalized after consultation",
    imageFile: "VEGAN STEM CELL - IV DRIP.png",
    isSignature: true,
    order: 1,
    bestFor: [
      "Skin rejuvenation",
      "Healthy ageing support",
      "Dull and tired skin",
      "Cellular wellness",
      "Antioxidant replenishment",
      "Hair, skin & nail nourishment",
    ],
  },
  {
    name: "Carbon Facial Laser Therapy",
    slug: "carbon-facial-laser-therapy",
    tagline: "Non-invasive laser rejuvenation for brighter, clearer skin.",
    description:
      "A non-invasive laser skin rejuvenation treatment combining medical-grade carbon solution with Q-Switched Laser technology to deeply cleanse pores, exfoliate dead skin cells, reduce excess oil, stimulate collagen production, and restore a clearer, brighter, and smoother complexion.",
    category: "face",
    gender: "all",
    price: 6000,
    priceLabel: "₹6,000 / Session",
    duration: "45–60 Minutes",
    sessions: "4–6 Sessions",
    imageFile: "CARBON FACIAL LASER THERAPY.png",
    isSignature: true,
    order: 2,
    bestFor: [
      "Oily and acne-prone skin",
      "Active acne",
      "Enlarged pores",
      "Dull and tired skin",
      "Uneven skin tone",
      "Mild pigmentation",
      "Skin brightening",
    ],
  },
  {
    name: "HIFU Face & Neck",
    slug: "hifu-face-neck",
    tagline: "Non-surgical lifting and tightening using focused ultrasound.",
    description:
      "A non-invasive skin tightening and facial lifting treatment using High-Intensity Focused Ultrasound (HIFU) to stimulate deep collagen production beneath the skin's surface. Lifts sagging skin, improves facial contours, and reduces fine lines — without surgery or downtime.",
    category: "face",
    gender: "all",
    price: 25000,
    priceLabel: "₹25,000 / Session",
    duration: "45–60 Minutes",
    sessions: "1–2 Sessions per Year",
    imageFile: "HIFU FACE & NECK.png",
    isSignature: true,
    order: 3,
    bestFor: [
      "Mild to moderate skin laxity",
      "Sagging cheeks",
      "Jawline definition",
      "Double chin",
      "Fine lines & wrinkles",
      "Non-surgical facial lifting",
      "Natural collagen stimulation",
    ],
  },
  {
    name: "GFC Hair Treatment",
    slug: "gfc-hair-treatment",
    tagline: "Growth Factor Concentrate for powerful hair restoration.",
    description:
      "An advanced regenerative hair restoration treatment using Growth Factor Concentrate (GFC) derived from the client's own blood to stimulate dormant follicles, improve hair density, and accelerate healthy hair growth.",
    category: "hair",
    gender: "all",
    price: 8500,
    priceLabel: "₹8,500 / Session",
    duration: "45–60 Minutes",
    sessions: "4–6 Sessions",
    imageFile: "GFC.png",
    isSignature: true,
    order: 4,
    bestFor: [
      "Hair thinning",
      "Excessive hair fall",
      "Reduced hair density",
      "Weak hair roots",
      "Poor scalp health",
      "Slow hair growth",
    ],
  },
  {
    name: "Skin Brightening IV Drip",
    slug: "skin-brightening-iv-drip",
    tagline: "Intravenous skin luminosity therapy for a radiant glow.",
    description:
      "A premium intravenous skin rejuvenation therapy formulated to support a brighter, more radiant complexion from within. Delivers antioxidants, vitamins, amino acids, and skin-rejuvenating nutrients directly into the bloodstream for maximum absorption.",
    category: "iv-therapy",
    gender: "all",
    price: 100000,
    priceLabel: "₹1,00,000 / Session",
    duration: "25–30 Minutes",
    sessions: "Personalized after consultation",
    imageFile: "SKIN LIGHTNING (IV DRIP).png",
    isSignature: true,
    order: 5,
    bestFor: [
      "Dull and tired-looking skin",
      "Uneven skin tone",
      "Loss of natural radiance",
      "Sun-damaged skin",
      "Mild pigmentation",
      "Improved skin luminosity",
    ],
  },
  // ─────────────────────────── OTHER SERVICES ───────────────────────────
  {
    name: "PRP Face Rejuvenation",
    slug: "prp-face-rejuvenation",
    tagline: "Harness your body's own growth factors for youthful skin.",
    description:
      "A regenerative facial treatment using Platelet-Rich Plasma (PRP) derived from the client's own blood to naturally stimulate collagen production, accelerate skin repair, and enhance overall skin quality.",
    category: "face",
    gender: "all",
    price: 8500,
    priceLabel: "₹8,500 / Session",
    duration: "45–60 Minutes",
    sessions: "4–6 Sessions",
    imageFile: "FACE.png",
    isSignature: false,
    order: 6,
    bestFor: ["Acne scars", "Fine lines & wrinkles", "Dull and tired skin", "Uneven skin texture", "Early signs of ageing"],
  },
  {
    name: "GFC Face Rejuvenation",
    slug: "gfc-face-rejuvenation",
    tagline: "Highly concentrated growth factors to refresh and restore skin.",
    description:
      "An advanced regenerative facial treatment using Growth Factor Concentrate (GFC) to stimulate cellular repair, boost collagen production, and accelerate natural skin rejuvenation.",
    category: "face",
    gender: "all",
    price: 8500,
    priceLabel: "₹8,500 / Session",
    duration: "45–60 Minutes",
    sessions: "4–6 Sessions",
    imageFile: "FACE.png",
    isSignature: false,
    order: 7,
    bestFor: ["Acne scars", "Fine lines & wrinkles", "Dull and dehydrated skin", "Loss of skin firmness"],
  },
  {
    name: "Acne Treatment",
    slug: "acne-treatment",
    tagline: "Targeted therapies to clear acne and restore skin confidence.",
    description:
      "Advanced acne management combining clinical-grade treatments to clear active acne, reduce marks, and prevent future breakouts.",
    category: "skin",
    gender: "all",
    price: 6000,
    priceLabel: "₹6,000 / Session",
    duration: "30–45 Minutes",
    sessions: "4–8 Sessions",
    imageFile: "ACNE.png",
    isSignature: false,
    order: 8,
    bestFor: ["Active acne", "Acne marks", "Oily skin", "Enlarged pores", "Skin texture improvement"],
  },
  {
    name: "Pigmentation Treatment",
    slug: "pigmentation-treatment",
    tagline: "Even out skin tone and restore natural radiance.",
    description:
      "Targeted treatments to reduce hyperpigmentation, sun spots, and uneven skin tone for a clearer, more luminous complexion.",
    category: "skin",
    gender: "all",
    price: 8500,
    priceLabel: "₹8,500 / Session",
    duration: "30–60 Minutes",
    sessions: "4–6 Sessions",
    imageFile: "PIGMENTATION.png",
    isSignature: false,
    order: 9,
    bestFor: ["Dark spots", "Sun damage", "Uneven skin tone", "Post-acne marks", "Melasma"],
  },
  {
    name: "Non-Invasive Fat Loss",
    slug: "non-invasive-fat-loss",
    tagline: "Body contouring without surgery or downtime.",
    description:
      "A comprehensive non-surgical body contouring treatment targeting stubborn fat deposits through a combination of IV metabolic support and precision injectables.",
    category: "body",
    gender: "all",
    price: 25000,
    priceLabel: "₹25,000 / Session",
    duration: "30–45 Minutes",
    sessions: "Personalized after consultation",
    imageFile: "NON INVASIVE FAT LOSS PROCEDURE.png",
    isSignature: false,
    order: 10,
    bestFor: ["Stubborn body fat", "Body contouring", "Double chin", "Love handles", "Inch-loss support"],
  },
];

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const signatureOnly = searchParams.get("signature") === "true";
    const category = searchParams.get("category");

    // Purge old incompatible service documents (old schema had no 'name' field)
    await Service.deleteMany({ name: { $exists: false } });

    // Auto-seed if empty
    const count = await Service.countDocuments();
    if (count === 0) {
      const signaturePath = path.join(process.cwd(), "public", "signature");
      const toInsert = [];

      for (const s of SEED_SERVICES) {
        let imageUrl = "";
        const localFilePath = path.join(signaturePath, s.imageFile);

        if (fs.existsSync(localFilePath)) {
          try {
            imageUrl = await uploadLocalToCloudinary(
              localFilePath,
              `service-${s.slug}`
            );
          } catch {
            // fallback to local path if cloudinary fails
            imageUrl = `/signature/${s.imageFile}`;
          }
        } else {
          imageUrl = `/signature/${s.imageFile}`;
        }

        const { imageFile, ...rest } = s;
        toInsert.push({ ...rest, image: imageUrl });
      }

      await Service.insertMany(toInsert);
    }

    const filter: Record<string, unknown> = { isActive: true };
    if (signatureOnly) filter.isSignature = true;
    if (category) filter.category = category;

    const services = await Service.find(filter).sort({ order: 1 });
    return NextResponse.json(services);
  } catch (error) {
    console.error("[SERVICES_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}
