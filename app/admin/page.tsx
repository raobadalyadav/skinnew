import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import Link from "next/link";
import { Edit, Trash } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await dbConnect();
  
  // Fetch blogs directly from DB in Server Component
  const blogs = await Blog.find().sort({ createdAt: -1 });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-serif text-gray-900">Blogs</h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Manage your content</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="bg-[#2dd4bf] hover:bg-[#5eead4] text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest transition-colors"
        >
          Create Blog
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {blogs.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500 text-sm">
                  No blogs found. Create your first post!
                </td>
              </tr>
            ) : (
              blogs.map((blog) => (
                <tr key={blog._id.toString()} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{blog.title}</div>
                    <div className="text-xs text-gray-500 mt-1">/{blog.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded-full ${
                      blog.status === "PUBLISHED" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    }`}>
                      {blog.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-3">
                    <Link href={`/admin/blog/edit/${blog._id}`} className="text-gray-400 hover:text-[#2dd4bf] transition-colors">
                      <Edit size={18} />
                    </Link>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
