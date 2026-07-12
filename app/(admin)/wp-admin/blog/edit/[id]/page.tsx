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
      <div className="flex items-center justify-center h-64 text-sm text-gray-400 dark:text-gray-500">
        Loading…
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-gray-500 dark:text-gray-400">Blog not found.</p>
        <button onClick={() => router.push("/wp-admin")} className="text-[#2dd4bf] underline text-sm">
          Back to dashboard
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-gray-900 dark:text-white">Edit Blog</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">Updating post</p>
      </div>
      {blog && (
        <BlogForm initialData={blog} authorId={(session?.user as any)?.id ?? ""} />
      )}
    </div>
  );
}
