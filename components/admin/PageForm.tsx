"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import TiptapEditor from "@/components/admin/TiptapEditor";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface PageFormProps {
  initialData?: {
    title: string;
    slug: string;
    content: string;
    seoTitle?: string;
    seoDescription?: string;
    isActive: boolean;
  };
  isEditing?: boolean;
}

export default function PageForm({ initialData, isEditing = false }: PageFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    content: initialData?.content || "",
    seoTitle: initialData?.seoTitle || "",
    seoDescription: initialData?.seoDescription || "",
    isActive: initialData?.isActive ?? true,
  });

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = isEditing ? `/api/pages/${initialData?.slug}` : "/api/pages";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        router.push("/wp-admin/pages");
        router.refresh();
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/wp-admin/pages">
          <Button variant="ghost" size="icon">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isEditing ? "Edit Page" : "Create New Page"}
          </h1>
          <p className="text-muted-foreground mt-2">
            Use the editor below to manage the page content.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && <div className="p-4 bg-red-100 text-red-800 rounded-md text-sm">{error}</div>}

        <div className="space-y-4 bg-card border rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Page Title</label>
              <Input
                placeholder="e.g., Privacy Policy"
                value={formData.title}
                onChange={(e) => {
                  const newTitle = e.target.value;
                  setFormData({
                    ...formData,
                    title: newTitle,
                    slug: !isEditing && formData.slug === generateSlug(formData.title) ? generateSlug(newTitle) : formData.slug,
                  });
                }}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Slug (URL)</label>
              <Input
                placeholder="e.g., privacy-policy"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="space-y-0.5">
              <label className="text-sm font-medium">Publish Status</label>
              <p className="text-xs text-muted-foreground">Make this page publicly accessible</p>
            </div>
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
            />
          </div>
        </div>

        <div className="space-y-4 bg-card border rounded-lg p-6">
          <h3 className="text-lg font-medium border-b pb-2 mb-4">SEO Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Meta Title</label>
              <Input
                placeholder="e.g., Privacy Policy | Skins by Srishti"
                value={formData.seoTitle}
                onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                maxLength={70}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Meta Description</label>
              <Input
                placeholder="e.g., Read the privacy policy and terms of service..."
                value={formData.seoDescription}
                onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                maxLength={160}
              />
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6 space-y-2">
          <label className="text-sm font-medium">Content</label>
          <div className="border rounded-md min-h-[400px]">
            <TiptapEditor
              content={formData.content}
              onChange={(html) => setFormData((prev) => ({ ...prev, content: html }))}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? "Saving..." : isEditing ? "Update Page" : "Publish Page"}
          </Button>
        </div>
      </form>
    </div>
  );
}
