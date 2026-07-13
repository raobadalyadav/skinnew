import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Transformation from "@/models/Transformation";

const defaultTransformations = [
  {
    name: "Srishti's Journey",
    title: "From battling PCOD, Diabetes, Thyroid & more to complete transformation.",
    beforeImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Anamika's Journey",
    title: "Overcame perimenopausal challenges, reclaiming her confidence & radiance.",
    beforeImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
  }
];

export async function GET() {
  try {
    await connectDB();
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
