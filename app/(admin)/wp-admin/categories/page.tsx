"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import CategoryManager from "@/components/admin/CategoryManager";

export default function CategoriesPage() {
  const { status } = useSession();
  const router = useRouter();

  // Auth guard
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
        <h1 className="text-2xl font-serif text-gray-900 dark:text-white">Categories</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">
          Hierarchical content taxonomy
        </p>
      </div>

      {/* Visual legend */}
      <div className="flex flex-wrap gap-4 mb-6 text-xs text-gray-500 dark:text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#2dd4bf] inline-block" />
          Hover any row to add sub-categories or edit
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
          Unlimited nesting depth
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
          Deleting promotes children to root
        </span>
      </div>

      {/* CategoryManager fetches its own data via GraphQL — no DB imports here */}
      <CategoryManager />
    </div>
  );
}
