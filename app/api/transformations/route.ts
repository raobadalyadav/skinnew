import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Transformation from "@/models/Transformation";

const defaultTransformations = [
  {
    name: "Srishti's Journey",
    title: "From battling PCOD, Diabetes, Thyroid & more to complete transformation.",
    beforeImage: "https://res.cloudinary.com/dajj6sld5/image/upload/v1783977507/skinbysristy/xymdqkjebxgrteshu1mb.png",
    afterImage: "https://res.cloudinary.com/dajj6sld5/image/upload/v1783798468/skinbysristy/ozkwmopmklowbtbuf7pa.jpg",
  },
  {
    name: "Anamika's Journey",
    title: "Overcame perimenopausal challenges, reclaiming her confidence & radiance.",
    beforeImage: "https://res.cloudinary.com/dajj6sld5/image/upload/v1783808126/skinbysristy/nannes0sxh84whuxod23.jpg",
    afterImage: "https://res.cloudinary.com/dajj6sld5/image/upload/v1783798521/skinbysristy/fapjheruemp6gvtrndin.jpg",
  }
];

export async function GET() {
  try {
    await connectDB();
    
    // Purge old schema documents that don't match the new model
    await Transformation.deleteMany({ name: { $exists: false } });

    let transformations = await Transformation.find().sort({ createdAt: 1 });
    
    // Fallback seed if DB is empty
    if (transformations.length === 0) {
      transformations = await Transformation.insertMany(defaultTransformations);
    }
    
    return NextResponse.json(transformations);
  } catch (error) {
    console.error("Error fetching transformations:", error);
    // Return defaults if DB connection fails for any reason
    return NextResponse.json(defaultTransformations);
  }
}
