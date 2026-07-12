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
      <div className="flex items-center justify-center h-64 text-sm text-muted-foreground font-medium">
        Loading…
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-foreground tracking-tight">Categories</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your hierarchical content taxonomy.
        </p>
      </div>

      {/* Visual legend */}
      <div className="flex flex-wrap gap-4 mb-6 text-xs text-muted-foreground bg-card border border-border p-3 rounded-lg shadow-sm">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-primary inline-block" />
          Hover any row to add sub-categories or edit
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
          Unlimited nesting depth
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-destructive inline-block" />
          Deleting promotes children to root
        </span>
      </div>

      {/* CategoryManager fetches its own data via GraphQL */}
      <CategoryManager />
    </div>
  );
}
