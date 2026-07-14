import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Consultation } from "@/models/Consultation";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    const { name, email, phone, serviceOfInterest, message } = body;

    // Basic validation
    if (!name || !email || !phone || !serviceOfInterest) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Save to Database
    const newConsultation = await Consultation.create({
      name,
      email,
      phone,
      serviceOfInterest,
      message: message || "",
    });

    return NextResponse.json(
      { 
        success: true, 
        message: "Your consultation request has been received. Our team will contact you shortly." 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Consultation Submission Error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
