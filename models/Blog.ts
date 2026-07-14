import mongoose, { Document, Schema } from "mongoose";

export interface IBlog extends Document {
  // Core content
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  coverImageAlt?: string;
  tags: string[];
  categories: mongoose.Types.ObjectId[]; // References to Category model
  status: "DRAFT" | "PUBLISHED";

  // Relations
  author: mongoose.Types.ObjectId;

  // SEO
  seoTitle?: string;
  seoDescription?: string;
  keywords: string[];

  // Geo targeting
  geoRegion?: string;
  geoPlacename?: string;
  geoPosition?: string; // e.g. "52.0406;-0.7594"

  // Analytics
  views: number;

  // Timestamps
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    // ── Core Content ──────────────────────────────────────────
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"],
    },
    excerpt: {
      type: String,
      maxlength: [300, "Excerpt cannot exceed 300 characters"],
      default: "",
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    coverImage: {
      type: String, // Cloudinary HTTPS URL
    },
    coverImageAlt: {
      type: String,
      default: "",
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    categories: [
      {
        type: Schema.Types.ObjectId,
        ref: "Category",
      },
    ],
    status: {
      type: String,
      enum: {
        values: ["DRAFT", "PUBLISHED"],
        message: "Status must be DRAFT or PUBLISHED",
      },
      default: "DRAFT",
    },

    // ── Relations ──────────────────────────────────────────────
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Author is required"],
    },

    // ── SEO ────────────────────────────────────────────────────
    seoTitle: {
      type: String,
      maxlength: [70, "SEO title should be under 70 characters"],
    },
    seoDescription: {
      type: String,
      maxlength: [160, "SEO description should be under 160 characters"],
    },
    keywords: [
      {
        type: String,
        trim: true,
      },
    ],

    // ── Geo Targeting ──────────────────────────────────────────
    geoRegion: {
      type: String,
      default: "GB-BKM",
    },
    geoPlacename: {
      type: String,
      default: "Milton Keynes",
    },
    geoPosition: {
      type: String,
      default: "52.0406;-0.7594",
    },

    // ── Analytics ──────────────────────────────────────────────
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
    publishedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// ──────────────────────────────────────────────────────────
// Pre-save Hook: Set publishedAt when status changes to PUBLISHED
// ──────────────────────────────────────────────────────────
BlogSchema.pre("save", async function () {
  if (this.isModified("status") && this.status === "PUBLISHED" && !this.publishedAt) {
    this.publishedAt = new Date();
  }
});

// ──────────────────────────────────────────────────────────
// Indexes for performance
// ──────────────────────────────────────────────────────────
// Slug index removed because it is handled in schema field definition
BlogSchema.index({ status: 1 });
BlogSchema.index({ author: 1 });
BlogSchema.index({ tags: 1 });
BlogSchema.index({ publishedAt: -1 });

// Full-text search index on title and content
BlogSchema.index({ title: "text", content: "text", tags: "text" });

export default mongoose.models.Blog ||
  mongoose.model<IBlog>("Blog", BlogSchema);
