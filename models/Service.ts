import mongoose, { Document, Schema } from "mongoose";

export type ServiceCategory = "face" | "skin" | "hair" | "body" | "iv-therapy";
export type ServiceGender = "men" | "women" | "all";

export interface IService extends Document {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: ServiceCategory;
  gender: ServiceGender;
  price: number;
  priceLabel?: string;       // e.g. "₹8,500 / Session"
  duration: string;          // e.g. "45–60 Minutes"
  sessions: string;          // e.g. "4–6 Sessions"
  image: string;             // Cloudinary URL
  isSignature: boolean;      // Top 5 featured services
  order: number;
  isActive: boolean;
  bestFor: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    name: {
      type: String,
      required: [true, "Service name is required"],
      trim: true,
      maxlength: [150, "Name cannot exceed 150 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"],
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: [200, "Tagline cannot exceed 200 characters"],
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["face", "skin", "hair", "body", "iv-therapy"],
      required: [true, "Category is required"],
    },
    gender: {
      type: String,
      enum: ["men", "women", "all"],
      default: "all",
    },
    price: {
      type: Number,
      default: 0,
    },
    priceLabel: {
      type: String,
      default: "",
    },
    duration: {
      type: String,
      default: "",
    },
    sessions: {
      type: String,
      default: "",
    },
    image: {
      type: String, // Cloudinary URL
      default: "",
    },
    isSignature: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    bestFor: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ServiceSchema.index({ slug: 1 }, { unique: true });
ServiceSchema.index({ category: 1, isActive: 1 });
ServiceSchema.index({ isSignature: 1, order: 1 });

export default mongoose.models.Service ||
  mongoose.model<IService>("Service", ServiceSchema);
