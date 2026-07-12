"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import BlogForm from "@/components/admin/BlogForm";

export default function NewBlogPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Auth guard — client-side redirect
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-gray-400 dark:text-gray-500">
        Loading…
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-gray-900 dark:text-white">Create New Blog</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">
          Draft a new post
        </p>
      </div>
      <BlogForm authorId={(session?.user as any)?.id ?? ""} />
    </div>
  );
}
