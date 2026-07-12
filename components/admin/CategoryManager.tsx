"use client";

import React, { useState, useCallback, useEffect } from "react";
import { ChevronRight, ChevronDown, Plus, Edit2, Trash2 } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  order: number;
  children: Category[];
  parent?: { id: string; name: string } | null;
}

// ─── Tree Node ──────────────────────────────────────────────────────────────

function CategoryTreeNode({
  category,
  depth,
  onAdd,
  onEdit,
  onDelete,
}: {
  category: Category;
  depth: number;
  onAdd: (parentId: string | null) => void;
  onEdit: (cat: Category) => void;
  onDelete: (id: string, name: string) => void;
}) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = category.children?.length > 0;

  return (
    <div>
      <div
        className="flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-muted/50 group transition-colors"
        style={{ paddingLeft: `${depth * 24 + 12}px` }}
      >
        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-muted-foreground hover:text-foreground w-5 h-5 flex items-center justify-center shrink-0 transition-colors"
        >
          {hasChildren ? (
            expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : (
            <span className="w-2.5 h-2.5 rounded-full border border-border inline-block" />
          )}
        </button>

        <span className={`flex-1 text-sm font-medium truncate ${category.isActive ? "text-foreground" : "text-muted-foreground line-through opacity-70"}`}>
          {category.name}
        </span>
        <span className="text-xs text-muted-foreground font-mono hidden sm:block opacity-70">/{category.slug}</span>

        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider hidden sm:block ${category.isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
          {category.isActive ? "Active" : "Inactive"}
        </span>

        {hasChildren && (
          <span className="text-[10px] text-primary font-bold hidden md:block px-2 bg-primary/5 rounded-full">
            {category.children.length} sub
          </span>
        )}

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
          <button onClick={() => onAdd(category.id)} title="Add sub-category"
            className="p-1.5 rounded-md text-primary hover:bg-primary/10 transition-colors">
            <Plus size={14} />
          </button>
          <button onClick={() => onEdit(category)} title="Edit"
            className="p-1.5 rounded-md text-blue-500 hover:bg-blue-500/10 transition-colors">
            <Edit2 size={14} />
          </button>
          <button onClick={() => onDelete(category.id, category.name)} title="Delete"
            className="p-1.5 rounded-md text-destructive hover:bg-destructive/10 transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {expanded && hasChildren && (
        <div className="border-l border-border ml-[22px] mt-1 space-y-1">
          {category.children.map((child) => (
            <CategoryTreeNode key={child.id} category={child} depth={depth + 1} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Category Form Modal ─────────────────────────────────────────────────────

function CategoryForm({
  parentId,
  editData,
  allFlat,
  onSave,
  onCancel,
}: {
  parentId: string | null;
  editData?: Category | null;
  allFlat: { id: string; name: string; depth: number }[];
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    name: editData?.name || "",
    slug: editData?.slug || "",
    description: editData?.description || "",
    parentId: editData?.parent?.id || parentId || "",
    isActive: editData?.isActive ?? true,
    order: editData?.order ?? 0,
  });
  const [loading, setLoading] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
    setForm((p) => ({ ...p, name, ...(editData ? {} : { slug }) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave({ ...form, parentId: form.parentId || null });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-200">
      <div className="bg-card rounded-xl shadow-lg w-full max-w-md border border-border">
        <div className="p-5 border-b border-border">
          <h2 className="font-serif text-xl tracking-tight text-foreground">
            {editData ? "Edit Category" : parentId ? "Add Sub-Category" : "Add Root Category"}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Name *</label>
            <input required type="text" value={form.name} onChange={handleNameChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Slug *</label>
            <input required type="text" value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Parent</label>
            <select value={form.parentId} onChange={(e) => setForm((p) => ({ ...p, parentId: e.target.value }))}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="">— None (Root) —</option>
              {allFlat.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {"  ".repeat(opt.depth)}{opt.depth > 0 ? "└ " : ""}{opt.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Description</label>
            <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Sort Order</label>
              <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
            </div>
            <div className="flex items-center pt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} className="w-4 h-4 rounded border-primary text-primary focus:ring-primary" />
                <span className="text-sm font-medium text-foreground">Active</span>
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-border mt-2">
            <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
            <button type="submit" disabled={loading} className="px-5 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-semibold transition-colors disabled:opacity-50">
              {loading ? "Saving…" : editData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── GraphQL helper ──────────────────────────────────────────────────────────

async function gql(query: string) {
  const res = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

const TREE_QUERY = `query { getCategoryTree {
  id name slug description image isActive order
  children {
    id name slug description image isActive order
    children {
      id name slug description image isActive order
      children {
        id name slug description image isActive order
      }
    }
  }
} }`;

// ─── Main Component ──────────────────────────────────────────────────────────

export default function CategoryManager() {
  const [tree, setTree] = useState<Category[]>([]);
  const [fetching, setFetching] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [parentId, setParentId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Category | null>(null);

  const refresh = useCallback(async () => {
    setFetching(true);
    try {
      const data = await gql(TREE_QUERY);
      setTree(data.getCategoryTree);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleAdd = (pId: string | null) => { setParentId(pId); setEditData(null); setShowForm(true); };
  const handleEdit = (cat: Category) => { setEditData(cat); setParentId(null); setShowForm(true); };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? Its children will become root categories.`)) return;
    await gql(`mutation { deleteCategory(id: "${id}") }`);
    await refresh();
  };

  const handleSave = async (form: any) => {
    const fields = `
      name: ${JSON.stringify(form.name)}
      slug: ${JSON.stringify(form.slug)}
      description: ${JSON.stringify(form.description || "")}
      parentId: ${form.parentId ? JSON.stringify(form.parentId) : "null"}
      isActive: ${form.isActive}
      order: ${form.order}
    `;
    if (editData) {
      await gql(`mutation { updateCategory(id: "${editData.id}", input: { ${fields} }) { id } }`);
    } else {
      await gql(`mutation { createCategory(input: { ${fields} }) { id } }`);
    }
    setShowForm(false);
    await refresh();
  };

  // Build flat list for the parent selector
  function flatten(cats: Category[], depth = 0): { id: string; name: string; depth: number }[] {
    const result: { id: string; name: string; depth: number }[] = [];
    for (const c of cats) {
      if (editData?.id === c.id) continue; // can't be own parent
      result.push({ id: c.id, name: c.name, depth });
      if (c.children?.length) result.push(...flatten(c.children, depth + 1));
    }
    return result;
  }

  return (
    <>
      {showForm && (
        <CategoryForm
          parentId={parentId}
          editData={editData}
          allFlat={flatten(tree)}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-border bg-muted/30">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-widest">
            Category Hierarchy
          </h3>
          <button
            onClick={() => handleAdd(null)}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-colors w-full sm:w-auto justify-center sm:justify-start shadow-sm"
          >
            <Plus size={14} />
            Add Root Category
          </button>
        </div>

        <div className="p-4 min-h-[200px] space-y-1">
          {fetching ? (
            <div className="flex items-center justify-center h-32 text-muted-foreground text-sm font-medium">
              Loading categories…
            </div>
          ) : tree.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-sm gap-3">
              <p>No categories yet.</p>
              <button onClick={() => handleAdd(null)} className="text-primary underline underline-offset-4 font-medium hover:text-primary/80">
                Create your first category
              </button>
            </div>
          ) : (
            tree.map((cat) => (
              <CategoryTreeNode key={cat.id} category={cat} depth={0} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} />
            ))
          )}
        </div>
      </div>
    </>
  );
}
