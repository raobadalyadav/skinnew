import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Consultation } from "@/models/Consultation";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    const {
      name,
      email,
      phone,
      serviceOfInterest,
      message,
      serviceId,
      serviceName,
      serviceSlug,
      serviceCategory,
      variantName,
      variantArea,
      variantSessions,
      variantPrice,
      isCustomPricing,
      concern,
      areaOfConcern,
      callbackTime,
    } = body;

    // Basic validation
    if (!name || !phone || !serviceOfInterest || (concern && !message)) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Save to Database
    await Consultation.create({
      name,
      email: email || "",
      phone,
      serviceOfInterest,
      message: message || "",
      ...(serviceId ? { serviceId } : {}),
      serviceName: serviceName || "",
      serviceSlug: serviceSlug || "",
      serviceCategory: serviceCategory || "",
      variantName: variantName || "",
      variantArea: variantArea || "",
      variantSessions: variantSessions ? Number(variantSessions) : null,
      variantPrice: variantPrice ? Number(variantPrice) : null,
      isCustomPricing: !!isCustomPricing,
      concern: concern || "",
      areaOfConcern: areaOfConcern || "",
      callbackTime: callbackTime || "",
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
