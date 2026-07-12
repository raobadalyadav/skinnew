"use client";

import React, { useState, useCallback } from "react";
import { ChevronRight, ChevronDown, Plus, Edit2, Trash2, GripVertical } from "lucide-react";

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

interface CategoryTreeNodeProps {
  category: Category;
  depth: number;
  onAdd: (parentId: string | null) => void;
  onEdit: (cat: Category) => void;
  onDelete: (id: string, name: string) => void;
}

function CategoryTreeNode({ category, depth, onAdd, onEdit, onDelete }: CategoryTreeNodeProps) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = category.children && category.children.length > 0;

  return (
    <div>
      <div
        className={`flex items-center gap-2 py-2.5 px-3 rounded hover:bg-gray-50 group transition-colors ${!category.isActive ? "opacity-50" : ""}`}
        style={{ paddingLeft: `${depth * 20 + 12}px` }}
      >
        {/* Expand / Collapse */}
        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-gray-400 hover:text-gray-700 w-5 h-5 flex items-center justify-center shrink-0"
        >
          {hasChildren ? (
            expanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />
          ) : (
            <span className="w-3 h-3 rounded-full border border-gray-300 inline-block" />
          )}
        </button>

        {/* Category name */}
        <span className="flex-1 text-sm font-medium text-gray-800 truncate">{category.name}</span>
        <span className="text-[10px] text-gray-400 font-mono hidden sm:block">/{category.slug}</span>

        {/* Status badge */}
        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase hidden sm:block ${category.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
          {category.isActive ? "Active" : "Off"}
        </span>

        {/* Children count */}
        {hasChildren && (
          <span className="text-[9px] text-[#2dd4bf] font-bold hidden md:block">
            {category.children.length} sub
          </span>
        )}

        {/* Actions — visible on hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onAdd(category.id)}
            title="Add sub-category"
            className="p-1.5 rounded text-[#2dd4bf] hover:bg-[#2dd4bf]/10 transition-colors"
          >
            <Plus size={14} />
          </button>
          <button
            onClick={() => onEdit(category)}
            title="Edit"
            className="p-1.5 rounded text-blue-500 hover:bg-blue-50 transition-colors"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => onDelete(category.id, category.name)}
            title="Delete"
            className="p-1.5 rounded text-red-400 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Recursive children */}
      {expanded && hasChildren && (
        <div className="border-l border-gray-100 ml-[22px]">
          {category.children.map((child) => (
            <CategoryTreeNode
              key={child.id}
              category={child}
              depth={depth + 1}
              onAdd={onAdd}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Category Form Modal ───────────────────────────────────────────────────

interface CategoryFormProps {
  parentId: string | null;
  editData?: Category | null;
  allCategories: Category[];
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}

function CategoryForm({ parentId, editData, allCategories, onSave, onCancel }: CategoryFormProps) {
  const [form, setForm] = useState({
    name: editData?.name || "",
    slug: editData?.slug || "",
    description: editData?.description || "",
    image: editData?.image || "",
    parentId: editData?.parent?.id || parentId || "",
    isActive: editData?.isActive ?? true,
    order: editData?.order ?? 0,
  });
  const [loading, setLoading] = useState(false);

  // Auto-generate slug from name
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
    setForm((p) => ({ ...p, name, slug }));
  };

  // Flatten tree for parent selector dropdown
  function flattenCategories(cats: Category[], depth = 0): { id: string; name: string; depth: number }[] {
    const result: { id: string; name: string; depth: number }[] = [];
    for (const cat of cats) {
      if (editData && cat.id === editData.id) continue; // can't be own parent
      result.push({ id: cat.id, name: cat.name, depth });
      if (cat.children?.length) {
        result.push(...flattenCategories(cat.children, depth + 1));
      }
    }
    return result;
  }

  const flatOptions = flattenCategories(allCategories);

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
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="p-6 border-b border-gray-100">
          <h2 className="font-serif text-xl text-gray-900">
            {editData ? "Edit Category" : parentId ? "Add Sub-Category" : "Add Root Category"}
          </h2>
          {parentId && !editData && (
            <p className="text-xs text-gray-500 mt-1">Creating inside: {flatOptions.find(f => f.id === parentId)?.name}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">Name *</label>
              <input required type="text" value={form.name} onChange={handleNameChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
            </div>
            <div className="col-span-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">Slug *</label>
              <input required type="text" value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">Parent Category</label>
            <select value={form.parentId} onChange={(e) => setForm((p) => ({ ...p, parentId: e.target.value }))} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]">
              <option value="">— None (Root Category) —</option>
              {flatOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {"  ".repeat(opt.depth)}{opt.depth > 0 ? "└ " : ""}{opt.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf] h-20 resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">Sort Order</label>
              <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]" />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} className="w-4 h-4 accent-[#2dd4bf]" />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-2 pt-4 border-t border-gray-100">
            <button type="button" onClick={onCancel} className="px-5 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Cancel</button>
            <button type="submit" disabled={loading} className="px-6 py-2 bg-[#2dd4bf] hover:bg-[#5eead4] text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-50">
              {loading ? "Saving..." : editData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Main Category Manager ──────────────────────────────────────────────────

interface CategoryManagerProps {
  initialTree: Category[];
}

const GQL_ENDPOINT = "/api/graphql";

async function gql(query: string) {
  const res = await fetch(GQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

export default function CategoryManager({ initialTree }: CategoryManagerProps) {
  const [tree, setTree] = useState<Category[]>(initialTree);
  const [showForm, setShowForm] = useState(false);
  const [parentId, setParentId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Category | null>(null);

  const refreshTree = useCallback(async () => {
    const data = await gql(`query { getCategoryTree { id name slug description image isActive order children { id name slug isActive order children { id name slug isActive order children { id name slug isActive order children { id name slug isActive order } } } } } }`);
    setTree(data.getCategoryTree);
  }, []);

  const handleAdd = (pId: string | null) => {
    setParentId(pId);
    setEditData(null);
    setShowForm(true);
  };

  const handleEdit = (cat: Category) => {
    setEditData(cat);
    setParentId(null);
    setShowForm(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? Its sub-categories will become root categories.`)) return;
    await gql(`mutation { deleteCategory(id: "${id}") }`);
    await refreshTree();
  };

  const handleSave = async (form: any) => {
    if (editData) {
      await gql(`mutation { updateCategory(id: "${editData.id}", input: {
        name: ${JSON.stringify(form.name)}
        slug: ${JSON.stringify(form.slug)}
        description: ${JSON.stringify(form.description)}
        parentId: ${form.parentId ? JSON.stringify(form.parentId) : "null"}
        isActive: ${form.isActive}
        order: ${form.order}
      }) { id } }`);
    } else {
      await gql(`mutation { createCategory(input: {
        name: ${JSON.stringify(form.name)}
        slug: ${JSON.stringify(form.slug)}
        description: ${JSON.stringify(form.description)}
        parentId: ${form.parentId ? JSON.stringify(form.parentId) : "null"}
        isActive: ${form.isActive}
        order: ${form.order}
      }) { id } }`);
    }
    setShowForm(false);
    await refreshTree();
  };

  // Flatten tree for CategoryForm's dropdown (needed by CategoryForm)
  const flatAll: Category[] = [];
  function flattenAll(cats: Category[]) {
    for (const c of cats) {
      flatAll.push(c);
      if (c.children?.length) flattenAll(c.children);
    }
  }
  flattenAll(tree);

  return (
    <>
      {showForm && (
        <CategoryForm
          parentId={parentId}
          editData={editData}
          allCategories={tree}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-widest">Category Hierarchy</h3>
          <button
            onClick={() => handleAdd(null)}
            className="flex items-center gap-1.5 bg-[#2dd4bf] hover:bg-[#5eead4] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <Plus size={14} />
            Add Root Category
          </button>
        </div>

        <div className="p-3">
          {tree.length === 0 ? (
            <div className="py-12 text-center text-gray-400 text-sm">
              No categories yet. Create your first one above.
            </div>
          ) : (
            tree.map((cat) => (
              <CategoryTreeNode
                key={cat.id}
                category={cat}
                depth={0}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}
