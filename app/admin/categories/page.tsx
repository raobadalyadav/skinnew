import dbConnect from "@/lib/db";
import Category from "@/models/Category";
import CategoryManager from "@/components/admin/CategoryManager";

export const dynamic = "force-dynamic";

// ──────────────────────────────────────────────────────────────────────────────
// Recursive helper: build a nested tree from the flat MongoDB list (server-side)
// ──────────────────────────────────────────────────────────────────────────────
function buildTree(items: any[], parentId: string | null = null): any[] {
  return items
    .filter((item) => {
      const p = item.parent?._id?.toString() || item.parent?.toString() || null;
      return p === parentId;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((item) => ({
      id: item._id.toString(),
      name: item.name,
      slug: item.slug,
      description: item.description,
      image: item.image,
      isActive: item.isActive,
      order: item.order,
      parent: item.parent
        ? { id: item.parent._id?.toString() ?? item.parent.toString(), name: item.parent.name ?? "" }
        : null,
      children: buildTree(items, item._id.toString()),
    }));
}

export default async function CategoriesPage() {
  await dbConnect();

  const rawCategories = await Category.find({}).sort({ order: 1 }).lean();

  // Serialize for the client component
  const tree = buildTree(rawCategories as any[]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-serif text-gray-900">Categories</h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
            Hierarchical content taxonomy
          </p>
        </div>
      </div>

      {/* Visual legend */}
      <div className="flex flex-wrap gap-4 mb-6 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf] inline-block" />
          Click <b className="text-[#2dd4bf]">+</b> on any row to add a sub-category inside it
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-400 inline-block" />
          Unlimited nesting depth supported
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />
          Deleting a parent promotes its children to root
        </span>
      </div>

      <CategoryManager initialTree={tree} />
    </div>
  );
}
