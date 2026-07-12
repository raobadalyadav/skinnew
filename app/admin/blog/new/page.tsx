import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import BlogForm from "@/components/admin/BlogForm";
import { redirect } from "next/navigation";

export default async function NewBlogPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-gray-900">Create New Blog</h1>
        <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Draft a new post</p>
      </div>
      
      <BlogForm authorId={(session.user as any).id} />
    </div>
  );
}
