"use client";

import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import BlogForm from "@/components/admin/BlogForm";

export default function EditBlogPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Auth guard
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  // Fetch blog data from GraphQL API — NO direct DB access in client
  useEffect(() => {
    if (!id || status !== "authenticated") return;

    fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query {
          getBlogById(id: "${id}") {
            id title slug excerpt content coverImage coverImageAlt
            status seoTitle seoDescription keywords
            geoRegion geoPlacename geoPosition
            categories { id name }
          }
        }`,
      }),
    })
      .then((r) => r.json())
      .then((json) => {
        if (json.data?.getBlogById) {
          setBlog(json.data.getBlogById);
        } else {
          setNotFound(true);
        }
      })
      .finally(() => setLoading(false));
  }, [id, status]);

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-muted-foreground font-medium">
        Loading…
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4 animate-in fade-in zoom-in-95 duration-500">
        <p className="text-muted-foreground text-lg">Blog not found.</p>
        <button onClick={() => router.push("/wp-admin")} className="text-primary underline underline-offset-4 font-medium">
          Back to dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-foreground tracking-tight">Edit Blog</h1>
        <p className="text-sm text-muted-foreground mt-1">Make changes and update your post.</p>
      </div>
      {blog && (
        <BlogForm initialData={blog} authorId={(session?.user as any)?.id ?? ""} />
      )}
    </div>
  );
}
