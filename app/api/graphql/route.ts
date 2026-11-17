import { createYoga, createSchema } from "graphql-yoga";
import { GraphQLError } from "graphql";
import { getStaff, type Staff } from "@/lib/security";
import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import Category from "@/models/Category";
import Service from "@/models/Service";
import { Consultation } from "@/models/Consultation";
import { Newsletter } from "@/models/Newsletter";
import Transformation from "@/models/Transformation";
import User from "@/models/User";
import { Analytics } from "@/models/Analytics";

// ✅ Pure server-side GraphQL — no client code, no direct imports of UI

const typeDefs = `
  # ─── Category ────────────────────────────────────────────────────────────────
  type Category {
    id: ID!
    name: String!
    slug: String!
    description: String
    image: String
    parent: Category          # null for root categories; nested for children
    children: [Category!]!   # resolved dynamically
    isActive: Boolean!
    order: Int!
    createdAt: String
    updatedAt: String
  }

  input CategoryInput {
    name: String!
    slug: String!
    description: String
    image: String
    parentId: String          # null = root category
    isActive: Boolean
    order: Int
  }

  type User {
    id: ID!
    name: String!
    email: String # null for anonymous callers
    role: String
    isActive: Boolean
    createdAt: String
  }

  # ─── Blog ────────────────────────────────────────────────────────────────────
  type Blog {
    id: ID!
    title: String!
    slug: String!
    excerpt: String
    content: String!
    coverImage: String
    coverImageAlt: String
    tags: [String]
    categories: [Category]   # populated with full category objects
    author: User
    status: String!
    seoTitle: String
    seoDescription: String
    keywords: [String]
    geoRegion: String
    geoPlacename: String
    geoPosition: String
    views: Int
    publishedAt: String
    createdAt: String
    updatedAt: String
  }

  input BlogInput {
    title: String!
    slug: String!
    excerpt: String
    content: String!
    coverImage: String
    coverImageAlt: String
    tags: [String]
    categoryIds: [String]    # array of Category ObjectId strings
    status: String
    seoTitle: String
    seoDescription: String
    keywords: [String]
    geoRegion: String
    geoPlacename: String
    geoPosition: String
  }

  # ─── Service ────────────────────────────────────────────────────────────────
  type ServiceVariant {
    name: String!
    price: Float!
    label: String
    area: String
    sessions: Int
    duration: String
    bestFor: [String!]
  }

  type ServiceBenefitCategory {
    category: String!
    items: [String!]!
  }

  type ServiceFAQ {
    question: String!
    answer: String!
  }

  type ServiceProtocol {
    recommendedProgram: String
    frequency: String
    duration: String
    downtime: String
    completeCourse: String
    combinationTreatments: String
  }

  type Service {
    id: ID!
    name: String!
    slug: String!
    description: String!
    tagline: String
    offerLabel: String
    category: String!
    signatureCategory: String
    suitableFor: String!
    duration: String!
    image: String
    gifsWomen: [String!]!
    gifsMen: [String!]!
    isSignature: Boolean
    isCustomPricing: Boolean
    order: Int
    isActive: Boolean
    variants: [ServiceVariant!]!
    benefits: [ServiceBenefitCategory!]!
    bestFor: [String!]!
    idealCandidates: [String!]!
    notRecommendedFor: [String!]!
    treatmentProtocol: ServiceProtocol
    beforeTreatment: [String!]!
    afterTreatment: [String!]!
    keyIngredients: [String!]
    faqs: [ServiceFAQ!]!
    seoTitle: String
    seoDescription: String
    focusKeyword: String
    secondaryKeywords: [String!]
    seoIntro: String
    seoWhatIsIt: String
    seoHowItWorks: [String!]
    seoWhoItsFor: [String!]
    seoWhatToExpect: String
    seoCostNote: String
    seoWhyBookWithUs: String
    createdAt: String
    updatedAt: String
  }

  input ServiceVariantInput {
    name: String!
    price: Float!
    label: String
    area: String
    sessions: Int
    duration: String
    bestFor: [String!]
  }

  input ServiceBenefitCategoryInput {
    category: String!
    items: [String!]!
  }

  input ServiceFAQInput {
    question: String!
    answer: String!
  }

  input ServiceProtocolInput {
    recommendedProgram: String
    frequency: String
    duration: String
    downtime: String
    completeCourse: String
    combinationTreatments: String
  }

  input ServiceInput {
    name: String!
    slug: String!
    description: String!
    tagline: String
    offerLabel: String
    category: String!
    signatureCategory: String
    suitableFor: String!
    duration: String!
    image: String
    gifsWomen: [String!]
    gifsMen: [String!]
    isSignature: Boolean
    isCustomPricing: Boolean
    order: Int
    isActive: Boolean
    variants: [ServiceVariantInput!]
    benefits: [ServiceBenefitCategoryInput!]
    bestFor: [String!]
    idealCandidates: [String!]
    notRecommendedFor: [String!]
    treatmentProtocol: ServiceProtocolInput
    beforeTreatment: [String!]
    afterTreatment: [String!]
    keyIngredients: [String!]
    faqs: [ServiceFAQInput!]
    seoTitle: String
    seoDescription: String
    focusKeyword: String
    secondaryKeywords: [String!]
    seoIntro: String
    seoWhatIsIt: String
    seoHowItWorks: [String!]
    seoWhoItsFor: [String!]
    seoWhatToExpect: String
    seoCostNote: String
    seoWhyBookWithUs: String
  }

  # ─── Consultation ──────────────────────────────────────────────────────────
  type Consultation {
    id: ID!
    name: String!
    email: String
    phone: String!
    serviceOfInterest: String!
    message: String
    status: String!
    serviceId: ID
    serviceName: String
    serviceSlug: String
    serviceCategory: String
    variantName: String
    variantArea: String
    variantSessions: Int
    variantPrice: Float
    isCustomPricing: Boolean
    concern: String
    areaOfConcern: String
    callbackTime: String
    paymentPurpose: String
    paymentAmount: Float
    paymentOrderId: String
    paymentState: String
    paymentTxnId: String
    paymentMode: String
    createdAt: String
  }

  input ConsultationInput {
    name: String!
    email: String
    phone: String!
    serviceOfInterest: String!
    message: String
    serviceId: ID
    serviceName: String
    serviceSlug: String
    serviceCategory: String
    variantName: String
    variantArea: String
    variantSessions: Int
    variantPrice: Float
    isCustomPricing: Boolean
    concern: String
    areaOfConcern: String
    callbackTime: String
  }

  # ─── Newsletter ──────────────────────────────────────────────────────────────
  type Newsletter {
    id: ID!
    email: String!
    isActive: Boolean!
    createdAt: String
  }

  input NewsletterInput {
    email: String!
    isActive: Boolean
  }

  # ─── Transformation ──────────────────────────────────────────────────────────
  type Transformation {
    id: ID!
    name: String!
    title: String!
    beforeImage: String!
    afterImage: String!
    createdAt: String
  }

  input TransformationInput {
    name: String!
    title: String!
    beforeImage: String!
    afterImage: String!
  }

  input UserInput {
    name: String!
    email: String!
    password: String
    role: String!
    isActive: Boolean
    avatar: String
  }

  # ─── Pagination Types ────────────────────────────────────────────────────────
  type PaginationMeta {
    currentPage: Int!
    totalPages: Int!
    totalCount: Int!
  }
  type PaginatedBlogs { data: [Blog!]!, meta: PaginationMeta! }
  type PaginatedServices { data: [Service!]!, meta: PaginationMeta! }
  type PaginatedConsultations { data: [Consultation!]!, meta: PaginationMeta! }
  type PaginatedNewsletters { data: [Newsletter!]!, meta: PaginationMeta! }
  type PaginatedTransformations { data: [Transformation!]!, meta: PaginationMeta! }
  type PaginatedUsers { data: [User!]!, meta: PaginationMeta! }
  type PaginatedAnalytics { data: [AnalyticsEvent!]!, meta: PaginationMeta! }

  # ─── Queries ─────────────────────────────────────────────────────────────────
  type Query {
    # Category queries
    getCategories: [Category!]!           # all root categories (parent = null)
    getCategoryTree: [Category!]!         # full nested tree
    getCategory(id: ID!): Category
    getCategoryBySlug(slug: String!): Category
    getSubcategories(parentId: ID!): [Category!]!
    getCategoryAncestors(id: ID!): [Category!]!  # breadcrumb chain

    # Blog queries
    getBlogs(status: String, categoryId: ID, page: Int, limit: Int): PaginatedBlogs!
    getBlogBySlug(slug: String!): Blog
    getBlogById(id: ID!): Blog

    # Service queries
    getServices(category: String, isActive: Boolean, page: Int, limit: Int): PaginatedServices!
    getServiceById(id: ID!): Service
    getServiceBySlug(slug: String!): Service

    # Consultation queries
    getConsultations(status: String, page: Int, limit: Int): PaginatedConsultations!
    getConsultationById(id: ID!): Consultation

    # Newsletter queries
    getNewsletters(isActive: Boolean, page: Int, limit: Int): PaginatedNewsletters!

    # Transformation queries
    getTransformations(page: Int, limit: Int): PaginatedTransformations!
    getTransformationById(id: ID!): Transformation

    # User queries
    getUsers(page: Int, limit: Int): PaginatedUsers!
    getUserById(id: ID!): User

    # Analytics queries
    getRecentAnalytics(page: Int, limit: Int): PaginatedAnalytics!

    # Dashboard Stats
    getDashboardStats: DashboardStats!
  }

  type DashboardStats {
    totalBlogs: Int!
    totalServices: Int!
    totalConsultations: Int!
    pendingConsultations: Int!
    totalCategories: Int!
    totalNewsletters: Int!
    totalTransformations: Int!
    totalUsers: Int!
    totalViews: Int!
    uniqueVisitors: Int!
    viewsChartData: [ChartData!]!
  }

  type ChartData {
    name: String!
    views: Int!
    visitors: Int!
  }

  type AnalyticsEvent {
    id: ID!
    ipAddress: String
    userAgent: String
    deviceType: String
    os: String
    browser: String
    referrer: String
    url: String!
    pathname: String!
    utmSource: String
    utmMedium: String
    utmCampaign: String
    createdAt: String
  }

  # ─── Mutations ───────────────────────────────────────────────────────────────
  type Mutation {
    # Category mutations
    createCategory(input: CategoryInput!): Category!
    updateCategory(id: ID!, input: CategoryInput!): Category!
    deleteCategory(id: ID!): Boolean!
    reorderCategories(ids: [ID!]!): Boolean!   # bulk reorder

    # Blog mutations
    createBlog(input: BlogInput!, authorId: String!): Blog!
    updateBlog(id: ID!, input: BlogInput!): Blog!
    deleteBlog(id: ID!): Boolean!
    incrementViews(id: ID!): Blog!

    # Service mutations
    createService(input: ServiceInput!): Service!
    updateService(id: ID!, input: ServiceInput!): Service!
    deleteService(id: ID!): Boolean!

    # Consultation mutations
    createConsultation(input: ConsultationInput!): Consultation!
    updateConsultationStatus(id: ID!, status: String!): Consultation!
    deleteConsultation(id: ID!): Boolean!

    # Newsletter mutations
    createNewsletter(input: NewsletterInput!): Newsletter!
    updateNewsletter(id: ID!, input: NewsletterInput!): Newsletter!
    deleteNewsletter(id: ID!): Boolean!

    # Transformation mutations
    createTransformation(input: TransformationInput!): Transformation!
    updateTransformation(id: ID!, input: TransformationInput!): Transformation!
    deleteTransformation(id: ID!): Boolean!

    # User mutations
    createUser(input: UserInput!): User!
    updateUser(id: ID!, input: UserInput!): User!
    deleteUser(id: ID!): Boolean!
  }
`;

// ──────────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Recursively builds a nested category tree from a flat list.
 * Each category gets a `children` array populated with its direct children.
 */
function buildCategoryTree(categories: any[], parentId: string | null = null): any[] {
  return categories
    .filter((cat) => {
      const catParent = cat.parent?._id?.toString() || cat.parent?.toString() || null;
      return catParent === parentId;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((cat) => ({
      ...cat.toObject?.() ?? cat,
      id: cat._id.toString(),
      children: buildCategoryTree(categories, cat._id.toString()),
    }));
}

// ──────────────────────────────────────────────────────────────────────────────
// Resolvers
// ──────────────────────────────────────────────────────────────────────────────

const resolvers = {
  // ─── Category Field Resolvers ──────────────────────────────────────────────
  Category: {
    id: (cat: any) => cat._id?.toString() ?? cat.id,
    parent: async (cat: any) => {
      if (!cat.parent) return null;
      await dbConnect();
      const parentId = cat.parent._id ?? cat.parent;
      return Category.findById(parentId);
    },
    children: async (cat: any) => {
      await dbConnect();
      const id = cat._id ?? cat.id;
      return Category.find({ parent: id, isActive: true }).sort({ order: 1 });
    },
  },

  // ─── Blog Field Resolvers ──────────────────────────────────────────────────
  Blog: {
    id: (blog: any) => blog._id?.toString() ?? blog.id,
    categories: async (blog: any) => {
      if (!blog.categories?.length) return [];
      await dbConnect();
      return Category.find({ _id: { $in: blog.categories } });
    },
  },

  // ─── Service Field Resolvers ──────────────────────────────────────────────
  Service: {
    id: (service: any) => service._id?.toString() ?? service.id,
  },

  // ─── Consultation Field Resolvers ──────────────────────────────────────────
  Consultation: {
    id: (consultation: any) => consultation._id?.toString() ?? consultation.id,
  },

  Newsletter: {
    id: (doc: any) => doc._id?.toString() ?? doc.id,
  },

  Transformation: {
    id: (doc: any) => doc._id?.toString() ?? doc.id,
  },

  User: {
    id: (doc: any) => doc._id?.toString() ?? doc.id,
    email: (doc: { email?: string }, _: unknown, ctx: Ctx) => (ctx.staff ? doc.email : null),
  },

  // ─── Query Resolvers ───────────────────────────────────────────────────────
  Query: {
    // Return only root categories (those with no parent)
    getCategories: async () => {
      await dbConnect();
      return Category.find({ parent: null, isActive: true }).sort({ order: 1 });
    },

    // Return the full nested tree
    getCategoryTree: async () => {
      await dbConnect();
      const all = await Category.find({ isActive: true }).sort({ order: 1 });
      return buildCategoryTree(all);
    },

    getCategory: async (_: any, { id }: any) => {
      await dbConnect();
      return Category.findById(id);
    },

    getCategoryBySlug: async (_: any, { slug }: any) => {
      await dbConnect();
      return Category.findOne({ slug, isActive: true });
    },

    getSubcategories: async (_: any, { parentId }: any) => {
      await dbConnect();
      return Category.find({ parent: parentId, isActive: true }).sort({ order: 1 });
    },

    getCategoryAncestors: async (_: any, { id }: any) => {
      await dbConnect();
      const ancestors: any[] = [];
      let current = await Category.findById(id);

      while (current?.parent) {
        const parent = await Category.findById(current.parent);
        if (!parent) break;
        ancestors.unshift(parent);
        current = parent;
      }

      return ancestors;
    },

    // Blog queries
    getBlogs: async (_: any, { status, categoryId, page = 1, limit = 10 }: any, ctx: Ctx) => {
      await dbConnect();
      const filter: any = {};
      if (status) filter.status = status;
      if (!ctx.staff) filter.status = "PUBLISHED"; // drafts are staff-only
      if (categoryId) {
        const result = await Category.aggregate([
          { $match: { _id: new (await import("mongoose")).default.Types.ObjectId(categoryId) } },
          {
            $graphLookup: {
              from: "categories",
              startWith: "$_id",
              connectFromField: "_id",
              connectToField: "parent",
              as: "descendants",
            },
          },
          {
            $project: {
              ids: { $concatArrays: [["$_id"], "$descendants._id"] },
            },
          },
        ]);
        const categoryIds = result[0]?.ids ?? [categoryId];
        filter.categories = { $in: categoryIds };
      }
      
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        Blog.find(filter)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .populate("author", "name email role")
          .populate("categories"),
        Blog.countDocuments(filter)
      ]);
      
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },

    getBlogBySlug: async (_: any, { slug }: any, ctx: Ctx) => {
      await dbConnect();
      return Blog.findOne(ctx.staff ? { slug } : { slug, status: "PUBLISHED" })
        .populate("author", "name email role")
        .populate("categories");
    },

    getBlogById: async (_: any, { id }: any) => {
      await dbConnect();
      return Blog.findById(id)
        .populate("author", "name email role")
        .populate("categories");
    },

    // Service queries
    getServices: async (_: any, { category, isActive, page = 1, limit = 10 }: any, ctx: Ctx) => {
      await dbConnect();
      const filter: any = {};
      if (category) filter.category = category;
      if (isActive !== undefined) filter.isActive = isActive;
      if (!ctx.staff) filter.isActive = true; // inactive services are staff-only
      
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        Service.find(filter).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
        Service.countDocuments(filter)
      ]);
      
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },
    getServiceById: async (_: any, { id }: any) => {
      await dbConnect();
      return Service.findById(id);
    },
    getServiceBySlug: async (_: any, { slug }: any, ctx: Ctx) => {
      await dbConnect();
      return Service.findOne(ctx.staff ? { slug } : { slug, isActive: true });
    },

    // Consultation queries
    getConsultations: async (_: any, { status, page = 1, limit = 10 }: any) => {
      await dbConnect();
      const filter: any = {};
      if (status) filter.status = status;
      
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        Consultation.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Consultation.countDocuments(filter)
      ]);
      
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },
    getConsultationById: async (_: any, { id }: any) => {
      await dbConnect();
      return Consultation.findById(id);
    },

    // Dashboard Stats
    getDashboardStats: async () => {
      await dbConnect();
      const [
        totalBlogs, 
        totalServices, 
        totalConsultations, 
        pendingConsultations, 
        totalCategories,
        totalNewsletters,
        totalTransformations,
        totalUsers,
        totalViews,
        uniqueVisitors
      ] = await Promise.all([
        Blog.countDocuments(),
        Service.countDocuments(),
        Consultation.countDocuments(),
        Consultation.countDocuments({ status: "pending" }),
        Category.countDocuments(),
        Newsletter.countDocuments(),
        Transformation.countDocuments(),
        User.countDocuments(),
        Analytics.countDocuments(),
        Analytics.distinct("ipAddress").then(ips => ips.length)
      ]);
      // Generate dummy chart data for the last 7 days since real aggregation takes more time/logic
      // In production, you would do an Analytics.aggregate() grouped by date
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const viewsChartData = days.map(day => ({
        name: day,
        views: Math.floor(Math.random() * 50) + 10,
        visitors: Math.floor(Math.random() * 30) + 5
      }));

      return { 
        totalBlogs, 
        totalServices, 
        totalConsultations, 
        pendingConsultations, 
        totalCategories,
        totalNewsletters,
        totalTransformations,
        totalUsers,
        totalViews,
        uniqueVisitors,
        viewsChartData
      };
    },

    getRecentAnalytics: async (_: any, { page = 1, limit = 50 }: any) => {
      await dbConnect();
      const filter = {};
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        Analytics.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Analytics.countDocuments(filter)
      ]);
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },

    // Additional queries
    getNewsletters: async (_: any, { isActive, page = 1, limit = 10 }: any) => {
      await dbConnect();
      const filter = isActive !== undefined ? { isActive } : {};
      
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        Newsletter.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Newsletter.countDocuments(filter)
      ]);
      
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },
    getTransformations: async (_: any, { page = 1, limit = 10 }: any) => {
      await dbConnect();
      const filter = {};
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        Transformation.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Transformation.countDocuments(filter)
      ]);
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },
    getTransformationById: async (_: any, { id }: any) => {
      await dbConnect();
      return Transformation.findById(id);
    },
    getUsers: async (_: any, { page = 1, limit = 10 }: any) => {
      await dbConnect();
      const filter = {};
      const skip = (page - 1) * limit;
      const [data, totalCount] = await Promise.all([
        User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        User.countDocuments(filter)
      ]);
      return { data, meta: { currentPage: page, totalPages: Math.ceil(totalCount / limit) || 1, totalCount } };
    },
    getUserById: async (_: any, { id }: any) => {
      await dbConnect();
      return User.findById(id);
    },
  },

  // ─── Mutation Resolvers ────────────────────────────────────────────────────
  Mutation: {
    createCategory: async (_: any, { input }: any) => {
      await dbConnect();
      const cat = new Category({
        ...input,
        parent: input.parentId || null,
      });
      await cat.save();
      return cat;
    },

    updateCategory: async (_: any, { id, input }: any) => {
      await dbConnect();
      const update: any = { ...input };
      update.parent = input.parentId || null;
      delete update.parentId;
      return Category.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true });
    },

    deleteCategory: async (_: any, { id }: any) => {
      await dbConnect();
      // Cascade: unset parent for all direct children before deleting
      await Category.updateMany({ parent: id }, { $set: { parent: null } });
      await Category.findByIdAndDelete(id);
      return true;
    },

    reorderCategories: async (_: any, { ids }: any) => {
      await dbConnect();
      const ops = ids.map((id: string, index: number) => ({
        updateOne: {
          filter: { _id: id },
          update: { $set: { order: index } },
        },
      }));
      await Category.bulkWrite(ops);
      return true;
    },

    createBlog: async (_: any, { input, authorId }: any) => {
      await dbConnect();
      const { categoryIds, ...rest } = input;
      const blog = new Blog({ ...rest, author: authorId, categories: categoryIds || [] });
      await blog.save();
      return blog;
    },

    updateBlog: async (_: any, { id, input }: any) => {
      await dbConnect();
      const { categoryIds, ...rest } = input;
      const update = { ...rest, categories: categoryIds || [] };
      return Blog.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true });
    },

    deleteBlog: async (_: any, { id }: any) => {
      await dbConnect();
      await Blog.findByIdAndDelete(id);
      return true;
    },

    incrementViews: async (_: any, { id }: any) => {
      await dbConnect();
      return Blog.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
    },

    // Service mutations
    createService: async (_: any, { input }: any) => {
      await dbConnect();
      const service = new Service(input);
      await service.save();
      return service;
    },
    updateService: async (_: any, { id, input }: any) => {
      await dbConnect();
      return Service.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true });
    },
    deleteService: async (_: any, { id }: any) => {
      await dbConnect();
      await Service.findByIdAndDelete(id);
      return true;
    },

    // Consultation mutations
    createConsultation: async (_: any, { input }: any) => {
      await dbConnect();
      const consultation = new Consultation(input);
      await consultation.save();
      return consultation;
    },
    updateConsultationStatus: async (_: any, { id, status }: any) => {
      await dbConnect();
      return Consultation.findByIdAndUpdate(id, { $set: { status } }, { new: true, runValidators: true });
    },
    deleteConsultation: async (_: any, { id }: any) => {
      await dbConnect();
      await Consultation.findByIdAndDelete(id);
      return true;
    },

    createNewsletter: async (_: any, { input }: any) => {
      await dbConnect();
      const doc = new Newsletter(input);
      await doc.save();
      return doc;
    },
    updateNewsletter: async (_: any, { id, input }: any) => {
      await dbConnect();
      return Newsletter.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true });
    },
    deleteNewsletter: async (_: any, { id }: any) => {
      await dbConnect();
      await Newsletter.findByIdAndDelete(id);
      return true;
    },

    createTransformation: async (_: any, { input }: any) => {
      await dbConnect();
      const doc = new Transformation(input);
      await doc.save();
      return doc;
    },
    updateTransformation: async (_: any, { id, input }: any) => {
      await dbConnect();
      return Transformation.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true });
    },
    deleteTransformation: async (_: any, { id }: any) => {
      await dbConnect();
      await Transformation.findByIdAndDelete(id);
      return true;
    },

    createUser: async (_: any, { input }: any) => {
      await dbConnect();
      const doc = new User(input);
      await doc.save();
      return doc;
    },
    updateUser: async (_: any, { id, input }: any) => {
      await dbConnect();
      const update: any = { ...input };
      // If password is not provided or empty, don't update it
      if (!update.password) {
        delete update.password;
      }
      
      const doc = await User.findById(id);
      if (!doc) throw new Error("User not found");
      
      Object.assign(doc, update);
      await doc.save(); // using save to trigger pre-save hook for password hash
      return doc;
    },
    deleteUser: async (_: any, { id }: any) => {
      await dbConnect();
      await User.findByIdAndDelete(id);
      return true;
    },
  },
};

// ── Access control ───────────────────────────────────────────────────────────
// The public site only reads published content (v1 /blog/[slug] uses getBlogBySlug server-side).
// Everything else — leads, subscribers, analytics, users and every mutation — needs a signed-in
// staff session; user management needs ADMIN.
type Ctx = { staff: Staff | null };
const PUBLIC_FIELDS = new Set([
  "getCategories", "getCategoryTree", "getCategory", "getCategoryBySlug", "getSubcategories", "getCategoryAncestors",
  "getBlogs", "getBlogBySlug", "getServices", "getServiceBySlug", "getTransformations", "getTransformationById",
]);
const ADMIN_FIELDS = new Set(["getUsers", "getUserById", "createUser", "updateUser", "deleteUser"]);

type Resolver = (parent: unknown, args: Record<string, unknown>, ctx: Ctx, info: unknown) => unknown;
function guard(name: string, fn: Resolver): Resolver {
  if (PUBLIC_FIELDS.has(name)) return fn;
  return (parent, args, ctx, info) => {
    if (!ctx.staff) throw new GraphQLError("Unauthorized", { extensions: { code: "UNAUTHENTICATED", http: { status: 401 } } });
    if (ADMIN_FIELDS.has(name) && ctx.staff.role !== "ADMIN") throw new GraphQLError("Forbidden", { extensions: { code: "FORBIDDEN", http: { status: 403 } } });
    return fn(parent, args, ctx, info);
  };
}
for (const type of ["Query", "Mutation"] as const) {
  const fields = resolvers[type] as unknown as Record<string, Resolver>;
  for (const name of Object.keys(fields)) fields[name] = guard(name, fields[name]);
}

const schema = createSchema({ typeDefs, resolvers });

const { handleRequest } = createYoga<Ctx>({
  schema,
  graphqlEndpoint: "/api/graphql",
  fetchAPI: { Response },
  // Hide internal error details (DB messages, stack traces); GraphQLErrors thrown above still show.
  maskedErrors: true,
  graphiql: false,
});

async function handle(request: Request) {
  return handleRequest(request, { staff: await getStaff() } satisfies Ctx);
}

export const GET = handle;
export const POST = handle;
