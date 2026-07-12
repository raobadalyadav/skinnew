import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import BlogForm from "@/components/admin/BlogForm";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";

export default async function EditBlogPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  await dbConnect();
  const blog = await Blog.findById(params.id);

  if (!blog) {
    return <div>Blog not found</div>;
  }

  // Convert mongoose doc to plain object for client component serialization
  const initialData = JSON.parse(JSON.stringify(blog));

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-gray-900">Edit Blog</h1>
        <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Updating post</p>
      </div>
      
      <BlogForm initialData={initialData} authorId={(session.user as any).id} />
    </div>
  );
}
