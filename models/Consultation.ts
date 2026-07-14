import mongoose, { Document, Schema, Model } from "mongoose";

export interface IConsultation extends Document {
  name: string;
  email: string;
  phone: string;
  serviceOfInterest: string;
  message?: string;
  status: "pending" | "contacted" | "booked" | "completed";
  createdAt: Date;
}

const ConsultationSchema = new Schema<IConsultation>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  serviceOfInterest: { type: String, required: true },
  message: { type: String, required: false },
  status: { 
    type: String, 
    enum: ["pending", "contacted", "booked", "completed"],
    default: "pending" 
  },
  createdAt: { type: Date, default: Date.now },
});

export const Consultation: Model<IConsultation> = 
  mongoose.models.Consultation || mongoose.model<IConsultation>("Consultation", ConsultationSchema);
