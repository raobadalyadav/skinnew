import mongoose, { Document, Schema } from "mongoose";

export interface IMagazine extends Document {
  title: string;
  issue: string;
  description: string;
  cloudinaryPublicId: string; // used to build per-page image URLs on demand
  pdfUrl: string;             // original PDF, for download
  pageCount: number;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MagazineSchema = new Schema<IMagazine>(
  {
    title: { type: String, required: true, trim: true },
    issue: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    cloudinaryPublicId: { type: String, required: true },
    pdfUrl: { type: String, required: true },
    pageCount: { type: Number, required: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

MagazineSchema.index({ isActive: 1, order: 1 });

export default mongoose.models.Magazine || mongoose.model<IMagazine>("Magazine", MagazineSchema);
