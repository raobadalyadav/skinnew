import mongoose, { Document, Schema } from "mongoose";

/**
 * Category Model — Hierarchical / Self-Referential
 *
 * Tree Structure (adjacency list pattern):
 *
 *   Skincare (parent = null)          ← Root / Parent Category
 *     ├── Anti-Aging (parent = Skincare)
 *     │     ├── Botox (parent = Anti-Aging)
 *     │     └── Fillers (parent = Anti-Aging)
 *     └── Hydration (parent = Skincare)
 *   Treatments (parent = null)        ← Root / Parent Category
 *     ├── Face (parent = Treatments)
 *     └── Body (parent = Treatments)
 *
 * Rules:
 *   - parent = null → Root category (shown in nav, top-level)
 *   - parent = ObjectId → Child category (can itself be a parent too)
 *   - Depth is unlimited — any category can have children
 *   - Slugs are unique globally (e.g. "anti-aging", "botox")
 *   - Use getAncestors / getFullPath virtuals for breadcrumbs
 */

export interface ICategory extends Document {
  name: string;
  slug: string;
  description?: string;
  image?: string;         // Cloudinary URL
  parent?: mongoose.Types.ObjectId | null;
  isActive: boolean;
  order: number;          // display sort order within siblings
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-z0-9-]+$/,
        "Slug can only contain lowercase letters, numbers, and hyphens",
      ],
    },
    description: {
      type: String,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    image: {
      type: String, // Cloudinary HTTPS URL
    },
    parent: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null, // null = root/top-level category
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// ──────────────────────────────────────────────────────────
// Indexes
// ──────────────────────────────────────────────────────────
// Slug index removed because it is handled in schema field definition
CategorySchema.index({ parent: 1, order: 1 }); // Efficient sibling queries
CategorySchema.index({ parent: 1, isActive: 1 });

// ──────────────────────────────────────────────────────────
// Static Methods
// ──────────────────────────────────────────────────────────

// Get the full ancestor chain for breadcrumbs
// Returns array from root → immediate parent
CategorySchema.statics.getAncestors = async function (
  categoryId: mongoose.Types.ObjectId
): Promise<ICategory[]> {
  const ancestors: ICategory[] = [];
  let current = await this.findById(categoryId);

  while (current?.parent) {
    const parent = await this.findById(current.parent);
    if (!parent) break;
    ancestors.unshift(parent);
    current = parent;
  }

  return ancestors;
};

// Get the full subtree (category + all descendants) using $graphLookup
CategorySchema.statics.getSubtree = async function (
  categoryId: string
): Promise<ICategory[]> {
  return this.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(categoryId) } },
    {
      $graphLookup: {
        from: "categories",
        startWith: "$_id",
        connectFromField: "_id",
        connectToField: "parent",
        as: "descendants",
        maxDepth: 10,
      },
    },
  ]);
};

export default mongoose.models.Category ||
  mongoose.model<ICategory>("Category", CategorySchema);
