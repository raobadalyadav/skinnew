import mongoose, { Document, Schema } from "mongoose";

export type ServiceCategory = "face" | "skin" | "hair" | "body" | "iv-therapy";
export type ServiceSuitableFor = "Male & Female" | "Men Only" | "Women Only";

export interface IServiceVariant {
  name: string;       // e.g. "6 Sessions", "8 Sessions", "14+1 Sessions"
  price: number;      // 0 means "Customized Pricing"
  label?: string;     // e.g. area label "Full Face", "Under Arms"
  area?: string;      // for area-based treatments
  sessions?: number;  // numeric session count
  duration?: string;  // session duration override
  bestFor?: string[]; // concern-specific best for (area-based)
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
  duration?: string;        // session duration
  downtime?: string;
  completeCourse?: string;
  combinationTreatments?: string;
}

export interface IService extends Document {
  name: string;
  slug: string;
  description: string;           // Overview
  tagline?: string;              // Short tagline for cards
  offerLabel?: string;           // e.g. "Special Offer — Limited Period"
  category: ServiceCategory;
  signatureCategory?: "stem-cell-iv-drips" | "face" | "skin" | "hair" | "fat-loss";
  suitableFor: ServiceSuitableFor;
  duration: string;
  image: string;                 // fallback static image
  gifsWomen: string[];           // Cloudinary URLs for women GIFs
  gifsMen: string[];             // Cloudinary URLs for men GIFs
  isSignature: boolean;
  isCustomPricing: boolean;      // true = "Contact for Pricing"
  order: number;
  isActive: boolean;
  variants: IServiceVariant[];

  benefits: IServiceBenefitCategory[];
  bestFor: string[];             // top-level best for
  idealCandidates: string[];
  notRecommendedFor: string[];
  treatmentProtocol: IServiceProtocol;
  beforeTreatment: string[];
  afterTreatment: string[];
  keyIngredients?: string[];     // for IV drips
  faqs: IServiceFAQ[];

  // SEO landing-page copy (long-form, separate from the clinical fields above)
  seoTitle?: string;              // <title> tag override
  seoDescription?: string;        // <meta name="description"> override
  focusKeyword?: string;
  secondaryKeywords?: string[];
  seoIntro?: string;              // opening paragraph under the H1
  seoWhatIsIt?: string;           // "What Is X?" narrative paragraph(s)
  seoHowItWorks?: string[];       // ordered step-by-step
  seoWhoItsFor?: string[];        // "Who This Is Suited For" bullets
  seoWhatToExpect?: string;
  seoCostNote?: string;           // optional "X Cost" paragraph
  seoWhyBookWithUs?: string;      // supports [text](/path) internal links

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
    description: { type: String, default: "" },
    tagline: { type: String, default: "" },
    offerLabel: { type: String, default: "" },
    category: {
      type: String,
      enum: ["face", "skin", "hair", "body", "iv-therapy"],
      required: [true, "Category is required"],
    },
    signatureCategory: {
      type: String,
      enum: ["stem-cell-iv-drips", "face", "skin", "hair", "fat-loss"],
      default: null,
    },
    suitableFor: {
      type: String,
      enum: ["Male & Female", "Men Only", "Women Only"],
      default: "Male & Female",
    },
    duration: { type: String, default: "" },
    image: { type: String, default: "" },
    gifsWomen: [{ type: String }],
    gifsMen: [{ type: String }],
    isSignature: { type: Boolean, default: false },
    isCustomPricing: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    variants: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true, default: 0 },
        label: { type: String, default: "" },
        area: { type: String, default: "" },
        sessions: { type: Number, default: null },
        duration: { type: String, default: "" },
        bestFor: [{ type: String }],
      },
    ],
    benefits: [
      {
        category: { type: String, required: true },
        items: [{ type: String }],
      }
    ],
    bestFor: [{ type: String }],
    idealCandidates: [{ type: String }],
    notRecommendedFor: [{ type: String }],
    treatmentProtocol: {
      recommendedProgram: { type: String, default: "" },
      frequency: { type: String, default: "" },
      duration: { type: String, default: "" },
      downtime: { type: String, default: "" },
      completeCourse: { type: String, default: "" },
      combinationTreatments: { type: String, default: "" },
    },
    beforeTreatment: [{ type: String }],
    afterTreatment: [{ type: String }],
    keyIngredients: [{ type: String }],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      }
    ],
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    focusKeyword: { type: String, default: "" },
    secondaryKeywords: [{ type: String }],
    seoIntro: { type: String, default: "" },
    seoWhatIsIt: { type: String, default: "" },
    seoHowItWorks: [{ type: String }],
    seoWhoItsFor: [{ type: String }],
    seoWhatToExpect: { type: String, default: "" },
    seoCostNote: { type: String, default: "" },
    seoWhyBookWithUs: { type: String, default: "" },
  },
  { timestamps: true }
);

// Indexes
ServiceSchema.index({ category: 1, isActive: 1 });
ServiceSchema.index({ signatureCategory: 1, isActive: 1 });
ServiceSchema.index({ isSignature: 1, order: 1 });

export default mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
