import mongoose, { Document, Schema, Model } from "mongoose";

export interface IConsultation extends Document {
  name: string;
  email?: string;
  phone: string;
  serviceOfInterest: string;
  message?: string;
  status: "pending" | "contacted" | "booked" | "completed";

  // Structured link to the exact service + variant/package the visitor was viewing when they booked
  serviceId?: mongoose.Types.ObjectId;
  serviceName?: string;
  serviceSlug?: string;
  serviceCategory?: string;      // signatureCategory slug, e.g. "face" — used to rebuild the public URL
  variantName?: string;          // e.g. "8 Sessions – Full Face"
  variantArea?: string;          // e.g. "Full Face"
  variantSessions?: number;      // e.g. 8
  variantPrice?: number;         // in INR, snapshot at time of booking
  isCustomPricing?: boolean;

  // Concern-led lead flow
  concern?: string;
  areaOfConcern?: string;
  callbackTime?: string;

  // PhonePe online payment (amount is always priced on the server, never taken from the client)
  paymentPurpose?: "" | "consultation" | "package";
  paymentAmount?: number;        // INR
  paymentOrderId?: string;       // our merchantOrderId
  paymentState?: "" | "PENDING" | "COMPLETED" | "FAILED";
  paymentTxnId?: string;
  paymentMode?: string;
  paidAt?: Date;

  createdAt: Date;
}

const ConsultationSchema = new Schema<IConsultation>({
  name: { type: String, required: true },
  email: { type: String, default: "" },
  phone: { type: String, required: true },
  serviceOfInterest: { type: String, required: true },
  message: { type: String, required: false },
  status: {
    type: String,
    enum: ["pending", "contacted", "booked", "completed"],
    default: "pending"
  },
  serviceId: { type: Schema.Types.ObjectId, ref: "Service", required: false },
  serviceName: { type: String, default: "" },
  serviceSlug: { type: String, default: "" },
  serviceCategory: { type: String, default: "" },
  variantName: { type: String, default: "" },
  variantArea: { type: String, default: "" },
  variantSessions: { type: Number, default: null },
  variantPrice: { type: Number, default: null },
  isCustomPricing: { type: Boolean, default: false },
  concern: { type: String, default: "" },
  areaOfConcern: { type: String, default: "" },
  callbackTime: { type: String, default: "" },
  paymentPurpose: { type: String, enum: ["", "consultation", "package"], default: "" },
  paymentAmount: { type: Number, default: null },
  paymentOrderId: { type: String, index: { unique: true, sparse: true } },
  paymentState: { type: String, enum: ["", "PENDING", "COMPLETED", "FAILED"], default: "" },
  paymentTxnId: { type: String, default: "" },
  paymentMode: { type: String, default: "" },
  paidAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
});

export const Consultation: Model<IConsultation> =
  mongoose.models.Consultation || mongoose.model<IConsultation>("Consultation", ConsultationSchema);
