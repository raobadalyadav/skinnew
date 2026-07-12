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
        className="flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 group transition-colors"
        style={{ paddingLeft: `${depth * 20 + 12}px` }}
      >
        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 w-5 h-5 flex items-center justify-center shrink-0"
        >
          {hasChildren ? (
            expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : (
            <span className="w-2.5 h-2.5 rounded-full border border-gray-300 dark:border-gray-600 inline-block" />
          )}
        </button>

        <span className={`flex-1 text-sm font-medium truncate ${category.isActive ? "text-gray-800 dark:text-gray-200" : "text-gray-400 dark:text-gray-500 line-through"}`}>
          {category.name}
        </span>
        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono hidden sm:block">/{category.slug}</span>

        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase hidden sm:block ${category.isActive ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"}`}>
          {category.isActive ? "On" : "Off"}
        </span>

        {hasChildren && (
          <span className="text-[9px] text-[#2dd4bf] font-bold hidden md:block">
            {category.children.length} sub
          </span>
        )}

        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onAdd(category.id)} title="Add sub-category"
            className="p-1.5 rounded text-[#2dd4bf] hover:bg-[#2dd4bf]/10 transition-colors">
            <Plus size={13} />
          </button>
          <button onClick={() => onEdit(category)} title="Edit"
            className="p-1.5 rounded text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
            <Edit2 size={13} />
          </button>
          <button onClick={() => onDelete(category.id, category.name)} title="Delete"
            className="p-1.5 rounded text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {expanded && hasChildren && (
        <div className="border-l border-gray-100 dark:border-gray-700 ml-[22px]">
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200 dark:border-gray-700">
        <div className="p-5 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-serif text-xl text-gray-900 dark:text-white">
            {editData ? "Edit Category" : parentId ? "Add Sub-Category" : "Add Root Category"}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
          <div>
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">Name *</label>
            <input required type="text" value={form.name} onChange={handleNameChange}
              className="w-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">Slug *</label>
            <input required type="text" value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              className="w-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">Parent</label>
            <select value={form.parentId} onChange={(e) => setForm((p) => ({ ...p, parentId: e.target.value }))}
              className="w-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]">
              <option value="">— None (Root) —</option>
              {allFlat.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {"  ".repeat(opt.depth)}{opt.depth > 0 ? "└ " : ""}{opt.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-3 py-2 text-sm h-16 resize-none focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">Sort Order</label>
              <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                className="w-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} className="w-4 h-4 accent-[#2dd4bf]" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Active</span>
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2 border-t border-gray-100 dark:border-gray-700">
            <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Cancel</button>
            <button type="submit" disabled={loading} className="px-6 py-2 bg-[#2dd4bf] hover:bg-[#5eead4] text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-50">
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

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-widest">
            Category Hierarchy
          </h3>
          <button
            onClick={() => handleAdd(null)}
            className="flex items-center gap-1.5 bg-[#2dd4bf] hover:bg-[#5eead4] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors w-full sm:w-auto justify-center sm:justify-start"
          >
            <Plus size={13} />
            Add Root Category
          </button>
        </div>

        <div className="p-3 min-h-[200px]">
          {fetching ? (
            <div className="flex items-center justify-center h-32 text-gray-400 dark:text-gray-500 text-sm">
              Loading categories…
            </div>
          ) : tree.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-gray-400 dark:text-gray-500 text-sm gap-2">
              <p>No categories yet.</p>
              <button onClick={() => handleAdd(null)} className="text-[#2dd4bf] underline">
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
