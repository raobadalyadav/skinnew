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
      <div className="flex items-center justify-center h-64 text-sm text-muted-foreground font-medium">
        Loading…
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-foreground tracking-tight">Create New Blog</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Draft and publish a new post.
        </p>
      </div>
      <BlogForm authorId={(session?.user as any)?.id ?? ""} />
    </div>
  );
}
