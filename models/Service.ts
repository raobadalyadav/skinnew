import mongoose, { Document, Schema } from "mongoose";

export type ServiceCategory = "face" | "skin" | "hair" | "body" | "iv-therapy";
export type ServiceSuitableFor = "Male & Female" | "Men Only" | "Women Only";

export interface IServiceVariant {
  name: string;
  price: number;
  label?: string;
}

export interface IServiceBenefitCategory {
  category: string;
  items: string[];
}

export interface IServiceFAQ {
  question: string;
  answer: string;
}

export interface IServiceProtocol {
  recommendedProgram?: string;
  frequency?: string;
  completeCourse?: string;
  combinationTreatments?: string;
}

export interface IService extends Document {
  name: string;
  slug: string;
  description: string;           // Overview
  category: ServiceCategory;
  suitableFor: ServiceSuitableFor;
  duration: string;
  image: string;
  isSignature: boolean;
  order: number;
  isActive: boolean;
  variants: IServiceVariant[];

  benefits: IServiceBenefitCategory[];
  idealCandidates: string[];
  notRecommendedFor: string[];
  treatmentProtocol: IServiceProtocol;
  beforeTreatment: string[];
  afterTreatment: string[];
  faqs: IServiceFAQ[];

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
    description: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["face", "skin", "hair", "body", "iv-therapy"],
      required: [true, "Category is required"],
    },
    suitableFor: {
      type: String,
      enum: ["Male & Female", "Men Only", "Women Only"],
      default: "Male & Female",
    },
    duration: {
      type: String,
      default: "",
    },
    image: {
      type: String,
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
    variants: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        label: { type: String, default: "" },
      },
    ],
    benefits: [
      {
        category: { type: String, required: true },
        items: [{ type: String }],
      }
    ],
    idealCandidates: [{ type: String }],
    notRecommendedFor: [{ type: String }],
    treatmentProtocol: {
      recommendedProgram: { type: String, default: "" },
      frequency: { type: String, default: "" },
      completeCourse: { type: String, default: "" },
      combinationTreatments: { type: String, default: "" },
    },
    beforeTreatment: [{ type: String }],
    afterTreatment: [{ type: String }],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      }
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
ServiceSchema.index({ category: 1, isActive: 1 });
ServiceSchema.index({ isSignature: 1, order: 1 });

export default mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
