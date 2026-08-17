"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "@/components/admin/TiptapEditor";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";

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
    <div className="space-y-1">
      {categories.map((cat) => {
        const isChecked = selected.includes(cat.id);
        const hasChildren = cat.children?.length > 0;
        const isExpanded = expanded[cat.id] ?? true;

        return (
          <div key={cat.id}>
            <div
              className="flex items-center gap-2 py-1.5 hover:bg-accent rounded-md px-2 transition-colors"
              style={{ paddingLeft: `${depth * 16 + 8}px` }}
            >
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => setExpanded((p) => ({ ...p, [cat.id]: !isExpanded }))}
                  className="text-muted-foreground hover:text-foreground w-4 h-4 flex items-center justify-center shrink-0 transition-colors"
                >
                  <ChevronRight size={14} className={`transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                </button>
              ) : (
                <span className="w-4" />
              )}
              <label className="flex items-center gap-2 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(cat.id)}
                  className="w-3.5 h-3.5 rounded border-primary text-primary focus:ring-primary"
                />
                <span className={`text-sm ${isChecked ? "text-primary font-medium" : "text-foreground"}`}>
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
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(!!initialData?.slug);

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

  const [newCategoryName, setNewCategoryName] = useState("");
  const [addingCategory, setAddingCategory] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filterCategories = (cats: Category[], query: string): Category[] => {
    if (!query) return cats;
    const lowerQuery = query.toLowerCase();
    return cats.reduce((acc: Category[], cat) => {
      const match = cat.name.toLowerCase().includes(lowerQuery);
      const filteredChildren = cat.children ? filterCategories(cat.children, query) : [];
      if (match || filteredChildren.length > 0) {
        acc.push({ ...cat, children: filteredChildren });
      }
      return acc;
    }, []);
  };

  const fetchCategories = async () => {
    const r = await fetch("/api/graphql", {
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
    });
    const d = await r.json();
    setCategoryTree(d.data?.getCategoryTree || []);
  };

  // Fetch full category tree on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;
    setAddingCategory(true);
    const slug = newCategoryName.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
    const mutation = `mutation { createCategory(input: { name: "${newCategoryName}", slug: "${slug}", isActive: true, order: 0 }) { id } }`;
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation }),
      });
      const data = await res.json();
      if (!data.errors) {
        const newId = data.data.createCategory.id;
        setSelectedCategoryIds((prev) => [...prev, newId]);
        setNewCategoryName("");
        await fetchCategories(); // Refresh tree
      } else {
        alert("Error adding category.");
      }
    } catch {
      alert("Failed to add category.");
    } finally {
      setAddingCategory(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Auto-generate slug from title
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    if (!isSlugManuallyEdited) {
      const slug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
      setFormData((prev) => ({ ...prev, title, slug }));
    } else {
      setFormData((prev) => ({ ...prev, title }));
    }
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSlugManuallyEdited(true);
    handleChange(e);
  };

  const toggleCategory = (id: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    const file = e.target.files[0];
    setUploadingImage(true);
    
    const formDataPayload = new FormData();
    formDataPayload.append("file", file);
    
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formDataPayload,
      });
      const data = await res.json();
      
      if (res.ok && data.url) {
        setFormData(prev => ({ ...prev, coverImage: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      alert("Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const keywords = formData.keywords.split(",").map((k: string) => k.trim()).filter(Boolean);

    const input = {
      title: formData.title,
      slug: formData.slug,
      excerpt: formData.excerpt,
      content: formData.content,
      coverImage: formData.coverImage,
      status: formData.status,
      seoTitle: formData.seoTitle,
      seoDescription: formData.seoDescription,
      keywords,
      geoRegion: formData.geoRegion,
      geoPlacename: formData.geoPlacename,
      geoPosition: formData.geoPosition,
      categoryIds: selectedCategoryIds,
    };

    const query = initialData
      ? `mutation UpdateBlog($id: ID!, $input: BlogInput!) { updateBlog(id: $id, input: $input) { id } }`
      : `mutation CreateBlog($authorId: String!, $input: BlogInput!) { createBlog(authorId: $authorId, input: $input) { id } }`;

    const variables = initialData 
      ? { id: initialData.id || initialData._id, input }
      : { authorId, input };

    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables }),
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-5xl pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Core Content</h2>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Title *</Label>
              <Input required type="text" name="title" value={formData.title} onChange={handleTitleChange} className="text-base" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Content *</Label>
              <TiptapEditor content={formData.content} onChange={(html) => setFormData((prev) => ({ ...prev, content: html }))} />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Excerpt</Label>
              <textarea name="excerpt" value={formData.excerpt} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-20 resize-none" placeholder="Short summary shown in blog listings (max 300 chars)" />
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">SEO & Geo Targeting</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">SEO Title <span className="font-normal opacity-70">(max 70 chars)</span></Label>
                <Input type="text" name="seoTitle" value={formData.seoTitle} onChange={handleChange} maxLength={70} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Keywords <span className="font-normal opacity-70">(comma separated)</span></Label>
                <Input type="text" name="keywords" value={formData.keywords} onChange={handleChange} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">SEO Description <span className="font-normal opacity-70">(max 160 chars)</span></Label>
              <textarea name="seoDescription" value={formData.seoDescription} onChange={handleChange} maxLength={160} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-24 resize-none" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Geo Region</Label>
                <Input type="text" name="geoRegion" value={formData.geoRegion} onChange={handleChange} placeholder="e.g. GB-BKM" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Geo Placename</Label>
                <Input type="text" name="geoPlacename" value={formData.geoPlacename} onChange={handleChange} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Geo Position</Label>
                <Input type="text" name="geoPosition" value={formData.geoPosition} onChange={handleChange} className="font-mono text-xs" placeholder="lat;lng" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Publishing</h2>
            
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Status</Label>
              <select name="status" value={formData.status} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">URL Slug *</Label>
              <Input required type="text" name="slug" value={formData.slug} onChange={handleSlugChange} className="font-mono text-xs" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Cover Image URL</Label>
              <div className="flex flex-col gap-3">
                {formData.coverImage && (
                  <div className="relative w-full aspect-video rounded-md overflow-hidden border border-border">
                    <img src={formData.coverImage} alt="Cover Preview" className="object-cover w-full h-full" />
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} className="cursor-pointer" />
                  {uploadingImage && <span className="text-xs text-muted-foreground whitespace-nowrap animate-pulse">Uploading...</span>}
                </div>
                <Input type="text" name="coverImage" value={formData.coverImage} onChange={handleChange} placeholder="Or paste image URL directly..." />
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Categories</h2>
              {selectedCategoryIds.length > 0 && (
                <span className="text-xs text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full">{selectedCategoryIds.length}</span>
              )}
            </div>

            {categoryTree.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">
                No categories yet. Use the input below to create one!
              </p>
            ) : (
              <div className="space-y-3">
                <Input
                  type="text"
                  placeholder="Search categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 text-sm"
                />
                <ScrollArea className="h-64 border border-border rounded-md p-3">
                  <CategoryCheckboxTree
                    categories={filterCategories(categoryTree, searchQuery)}
                    selected={selectedCategoryIds}
                    onToggle={toggleCategory}
                  />
                </ScrollArea>
              </div>
            )}

            <div className="flex items-center gap-2 pt-2 border-t border-border">
              <Input 
                type="text" 
                placeholder="New Category Name..." 
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddCategory(); } }}
                className="h-8 text-xs"
              />
              <Button type="button" size="sm" variant="secondary" onClick={handleAddCategory} disabled={!newCategoryName.trim() || addingCategory} className="h-8">
                {addingCategory ? "..." : "Add"}
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" className="flex-1" onClick={() => router.push("/wp-admin")}>
              CANCEL
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 shadow-sm font-bold">
              {loading ? "SAVING..." : "SAVE BLOG"}
            </Button>
          </div>
        </div>

      </div>
    </form>
  );
}
