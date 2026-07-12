"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "@/components/admin/TiptapEditor";
import { ChevronRight } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  children: Category[];
  parent?: { id: string; name: string } | null;
}

interface BlogFormProps {
  initialData?: any;
  authorId: string;
}

// ─── Recursive category checkbox tree ────────────────────────────────────────
function CategoryCheckboxTree({
  categories,
  selected,
  onToggle,
  depth = 0,
}: {
  categories: Category[];
  selected: string[];
  onToggle: (id: string) => void;
  depth?: number;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <div>
      {categories.map((cat) => {
        const isChecked = selected.includes(cat.id);
        const hasChildren = cat.children?.length > 0;
        const isExpanded = expanded[cat.id] ?? true;

        return (
          <div key={cat.id}>
            <div
              className="flex items-center gap-2 py-1.5 hover:bg-gray-50 rounded px-2 transition-colors"
              style={{ paddingLeft: `${depth * 16 + 8}px` }}
            >
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => setExpanded((p) => ({ ...p, [cat.id]: !isExpanded }))}
                  className="text-gray-400 w-4 h-4 flex items-center justify-center shrink-0"
                >
                  <ChevronRight size={12} className={`transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                </button>
              ) : (
                <span className="w-4" />
              )}
              <label className="flex items-center gap-2 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(cat.id)}
                  className="w-3.5 h-3.5 accent-[#2dd4bf] rounded"
                />
                <span className={`text-sm ${isChecked ? "text-[#2dd4bf] font-medium" : "text-gray-700"}`}>
                  {cat.name}
                </span>
              </label>
            </div>
            {hasChildren && isExpanded && (
              <CategoryCheckboxTree
                categories={cat.children}
                selected={selected}
                onToggle={onToggle}
                depth={depth + 1}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Blog Form ───────────────────────────────────────────────────────────
export default function BlogForm({ initialData, authorId }: BlogFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categoryTree, setCategoryTree] = useState<Category[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(
    initialData?.categories?.map((c: any) => c.id ?? c._id ?? c) || []
  );

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    excerpt: initialData?.excerpt || "",
    content: initialData?.content || "",
    coverImage: initialData?.coverImage || "",
    status: initialData?.status || "DRAFT",
    seoTitle: initialData?.seoTitle || "",
    seoDescription: initialData?.seoDescription || "",
    keywords: initialData?.keywords?.join(", ") || "",
    geoRegion: initialData?.geoRegion || "GB-BKM",
    geoPlacename: initialData?.geoPlacename || "Milton Keynes",
    geoPosition: initialData?.geoPosition || "52.0406;-0.7594",
  });

  // Fetch full category tree on mount
  useEffect(() => {
    fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query {
          getCategoryTree {
            id name slug
            children { id name slug
              children { id name slug
                children { id name slug }
              }
            }
          }
        }`,
      }),
    })
      .then((r) => r.json())
      .then((d) => setCategoryTree(d.data?.getCategoryTree || []));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Auto-generate slug from title
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    if (!initialData) {
      const slug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
      setFormData((prev) => ({ ...prev, title, slug }));
    } else {
      setFormData((prev) => ({ ...prev, title }));
    }
  };

  const toggleCategory = (id: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const keywords = formData.keywords.split(",").map((k: string) => k.trim()).filter(Boolean);
    const categoryIdsStr = JSON.stringify(selectedCategoryIds);

    const baseFields = `
      title: ${JSON.stringify(formData.title)}
      slug: ${JSON.stringify(formData.slug)}
      excerpt: ${JSON.stringify(formData.excerpt)}
      content: ${JSON.stringify(formData.content)}
      coverImage: ${JSON.stringify(formData.coverImage)}
      status: ${JSON.stringify(formData.status)}
      seoTitle: ${JSON.stringify(formData.seoTitle)}
      seoDescription: ${JSON.stringify(formData.seoDescription)}
      keywords: ${JSON.stringify(keywords)}
      geoRegion: ${JSON.stringify(formData.geoRegion)}
      geoPlacename: ${JSON.stringify(formData.geoPlacename)}
      geoPosition: ${JSON.stringify(formData.geoPosition)}
      categoryIds: ${categoryIdsStr}
    `;

    const mutation = initialData
      ? `mutation { updateBlog(id: "${initialData._id}", input: { ${baseFields} }) { id } }`
      : `mutation { createBlog(authorId: "${authorId}", input: { ${baseFields} }) { id } }`;

    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation }),
      });
      const data = await res.json();

      if (data.errors) {
        alert("Error saving blog: " + data.errors[0].message);
      } else {
        router.push("/wp-admin");
        router.refresh();
      }
    } catch {
      alert("Failed to save blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-4xl">

      {/* ── Core Content ─────────────────────────────────────────────────────── */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-4">
        <h2 className="font-serif text-xl border-b pb-2 mb-2">Core Content</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Title *</label>
            <input required type="text" name="title" value={formData.title} onChange={handleTitleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">URL Slug *</label>
            <input required type="text" name="slug" value={formData.slug} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Excerpt</label>
          <textarea name="excerpt" value={formData.excerpt} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm h-16 resize-none focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" placeholder="Short summary shown in blog listings (max 300 chars)" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Cover Image URL</label>
            <input type="text" name="coverImage" value={formData.coverImage} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" placeholder="https://res.cloudinary.com/..." />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Status</label>
            <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Content *</label>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <TiptapEditor content={formData.content} onChange={(html) => setFormData((prev) => ({ ...prev, content: html }))} />
          </div>
        </div>
      </div>

      {/* ── Categories ───────────────────────────────────────────────────────── */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between border-b pb-2 mb-2">
          <h2 className="font-serif text-xl">Categories</h2>
          {selectedCategoryIds.length > 0 && (
            <span className="text-xs text-[#2dd4bf] font-bold">{selectedCategoryIds.length} selected</span>
          )}
        </div>

        {categoryTree.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6">
            No categories yet.{" "}
            <a href="/wp-admin/categories" target="_blank" className="text-[#2dd4bf] underline">Create categories first</a>.
          </p>
        ) : (
          <div className="max-h-64 overflow-y-auto border border-gray-100 rounded-lg p-2">
            <CategoryCheckboxTree
              categories={categoryTree}
              selected={selectedCategoryIds}
              onToggle={toggleCategory}
            />
          </div>
        )}
      </div>

      {/* ── SEO & Geo ────────────────────────────────────────────────────────── */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-4">
        <h2 className="font-serif text-xl border-b pb-2 mb-2">SEO & Geo Targeting</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">SEO Title <span className="font-normal text-gray-300">(max 70 chars)</span></label>
            <input type="text" name="seoTitle" value={formData.seoTitle} onChange={handleChange} maxLength={70} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Keywords <span className="font-normal text-gray-300">(comma separated)</span></label>
            <input type="text" name="keywords" value={formData.keywords} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">SEO Description <span className="font-normal text-gray-300">(max 160 chars)</span></label>
          <textarea name="seoDescription" value={formData.seoDescription} onChange={handleChange} maxLength={160} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm h-20 resize-none focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Geo Region</label>
            <input type="text" name="geoRegion" value={formData.geoRegion} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" placeholder="e.g. GB-BKM" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Geo Placename</label>
            <input type="text" name="geoPlacename" value={formData.geoPlacename} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Geo Position</label>
            <input type="text" name="geoPosition" value={formData.geoPosition} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" placeholder="lat;lng" />
          </div>
        </div>
      </div>

      {/* ── Actions ─────────────────────────────────────────────────────────── */}
      <div className="flex justify-end gap-4">
        <button type="button" onClick={() => router.push("/wp-admin")} className="px-6 py-3 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors uppercase tracking-widest">
          Cancel
        </button>
        <button type="submit" disabled={loading} className="px-8 py-3 bg-[#2dd4bf] hover:bg-[#5eead4] text-white rounded-lg text-sm font-bold transition-colors uppercase tracking-widest disabled:opacity-50">
          {loading ? "Saving..." : "Save Blog"}
        </button>
      </div>
    </form>
  );
}
