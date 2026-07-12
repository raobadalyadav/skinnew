"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Edit, Trash2, Plus, Sun, Moon, Layers, FileText } from "lucide-react";
import { useTheme } from "next-themes";

interface Blog {
  id: string;
  _id?: string;
  title: string;
  slug: string;
  status: string;
  createdAt: string;
}

async function fetchBlogs(): Promise<Blog[]> {
  const res = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query { getBlogs { id title slug status createdAt } }`,
    }),
  });
  const json = await res.json();
  return json.data?.getBlogs ?? [];
}

async function deleteBlog(id: string) {
  await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `mutation { deleteBlog(id: "${id}") }`,
    }),
  });
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  // Auth guard
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  // Fetch data on mount
  useEffect(() => {
    if (status === "authenticated") {
      fetchBlogs()
        .then(setBlogs)
        .finally(() => setLoading(false));
    }
  }, [status]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await deleteBlog(id);
    setBlogs((prev) => prev.filter((b) => b.id !== id));
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-gray-400">
        Loading…
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-serif text-gray-900 dark:text-white">Blogs</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">
            Manage your content
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            href="/wp-admin/blog/new"
            className="flex items-center gap-2 bg-[#2dd4bf] hover:bg-[#5eead4] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <Plus size={14} />
            Create Blog
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total", value: blogs.length, icon: <FileText size={18} /> },
          { label: "Published", value: blogs.filter((b) => b.status === "PUBLISHED").length, icon: <Layers size={18} /> },
          { label: "Drafts", value: blogs.filter((b) => b.status === "DRAFT").length, icon: <Layers size={18} /> },
        ].map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="text-[#2dd4bf]">{stat.icon}</div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-serif text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                <th className="px-5 py-3 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                <th className="px-5 py-3 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">Status</th>
                <th className="px-5 py-3 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Date</th>
                <th className="px-5 py-3 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {blogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-gray-400 dark:text-gray-500 text-sm">
                    No blogs yet.{" "}
                    <Link href="/wp-admin/blog/new" className="text-[#2dd4bf] underline">
                      Create your first post
                    </Link>
                  </td>
                </tr>
              ) : (
                blogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-900 dark:text-white text-sm">{blog.title}</div>
                      <div className="text-[11px] text-gray-400 mt-0.5 font-mono">/{blog.slug}</div>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded-full ${
                        blog.status === "PUBLISHED"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                      }`}>
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400 hidden md:table-cell">
                      {new Date(blog.createdAt).toLocaleDateString("en-GB")}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/wp-admin/blog/edit/${blog.id}`}
                          className="p-1.5 rounded text-gray-400 hover:text-[#2dd4bf] hover:bg-[#2dd4bf]/10 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </Link>
                        <button
                          onClick={() => handleDelete(blog.id, blog.title)}
                          className="p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
