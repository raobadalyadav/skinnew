"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

interface ServiceFormProps {
  initialData?: any;
}

export default function ServiceForm({ initialData }: ServiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    tagline: initialData?.tagline || "",
    description: initialData?.description || "",
    category: initialData?.category || "face",
    gender: initialData?.gender || "all",
    price: initialData?.price || 0,
    priceLabel: initialData?.priceLabel || "",
    duration: initialData?.duration || "",
    sessions: initialData?.sessions || "",
    image: initialData?.image || "",
    isSignature: initialData?.isSignature || false,
    order: initialData?.order || 0,
    isActive: initialData?.isActive ?? true,
    bestFor: initialData?.bestFor?.join(", ") || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: type === "number" ? Number(value) : value }));
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    if (!initialData) {
      const slug = name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
      setFormData((prev) => ({ ...prev, name, slug }));
    } else {
      setFormData((prev) => ({ ...prev, name }));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    const file = e.target.files[0];
    setUploadingImage(true);
    
    const formDataPayload = new FormData();
    formDataPayload.append("file", file);
    
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formDataPayload,
      });
      const data = await res.json();
      
      if (res.ok && data.url) {
        setFormData(prev => ({ ...prev, image: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      alert("Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const bestForArray = formData.bestFor.split(",").map((k: string) => k.trim()).filter(Boolean);

    const baseFields = `
      name: ${JSON.stringify(formData.name)}
      slug: ${JSON.stringify(formData.slug)}
      tagline: ${JSON.stringify(formData.tagline)}
      description: ${JSON.stringify(formData.description)}
      category: ${JSON.stringify(formData.category)}
      gender: ${JSON.stringify(formData.gender)}
      price: ${formData.price}
      priceLabel: ${JSON.stringify(formData.priceLabel)}
      duration: ${JSON.stringify(formData.duration)}
      sessions: ${JSON.stringify(formData.sessions)}
      image: ${JSON.stringify(formData.image)}
      isSignature: ${formData.isSignature}
      order: ${formData.order}
      isActive: ${formData.isActive}
      bestFor: ${JSON.stringify(bestForArray)}
    `;

    const mutation = initialData
      ? `mutation { updateService(id: "${initialData.id || initialData._id}", input: { ${baseFields} }) { id } }`
      : `mutation { createService(input: { ${baseFields} }) { id } }`;

    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation }),
      });
      const data = await res.json();

      if (data.errors) {
        alert("Error saving service: " + data.errors[0].message);
      } else {
        router.push("/wp-admin/services");
        router.refresh();
      }
    } catch {
      alert("Failed to save service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-5xl pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Service Info</h2>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Service Name *</Label>
              <Input required type="text" name="name" value={formData.name} onChange={handleNameChange} className="text-base" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Tagline</Label>
              <Input type="text" name="tagline" value={formData.tagline} onChange={handleChange} />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Description</Label>
              <textarea name="description" value={formData.description} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-32 resize-none" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Price (Numeric)</Label>
                <Input type="number" name="price" value={formData.price} onChange={handleChange} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Price Label (e.g. ₹8,500 / Session)</Label>
                <Input type="text" name="priceLabel" value={formData.priceLabel} onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Duration (e.g. 45–60 Minutes)</Label>
                <Input type="text" name="duration" value={formData.duration} onChange={handleChange} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Sessions (e.g. 4-6 Sessions)</Label>
                <Input type="text" name="sessions" value={formData.sessions} onChange={handleChange} />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Configuration</h2>
            
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Category *</Label>
              <select required name="category" value={formData.category} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <option value="face">Face</option>
                <option value="skin">Skin</option>
                <option value="hair">Hair</option>
                <option value="body">Body</option>
                <option value="iv-therapy">IV Therapy</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Gender</Label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <option value="all">All</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
              </select>
            </div>

            <div className="space-y-1.5 opacity-60">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">URL Slug (Auto-Generated) *</Label>
              <Input required type="text" name="slug" value={formData.slug} disabled className="font-mono text-xs bg-muted cursor-not-allowed" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Service Image</Label>
              <div className="flex flex-col gap-3">
                {formData.image && (
                  <div className="relative w-full aspect-video rounded-md overflow-hidden border border-border">
                    <img src={formData.image} alt="Service Preview" className="object-cover w-full h-full" />
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} className="cursor-pointer" />
                  {uploadingImage && <span className="text-xs text-muted-foreground whitespace-nowrap animate-pulse">Uploading...</span>}
                </div>
                <Input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="Or paste image URL directly..." />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Best For (comma separated)</Label>
              <Input type="text" name="bestFor" value={formData.bestFor} onChange={handleChange} placeholder="Acne, Scarring, Pigmentation" />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isSignature" name="isSignature" checked={formData.isSignature} onChange={handleChange} className="w-4 h-4 rounded border-border" />
              <Label htmlFor="isSignature" className="text-sm font-medium">Mark as Signature Service</Label>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isActive" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-4 h-4 rounded border-border" />
              <Label htmlFor="isActive" className="text-sm font-medium">Active (Visible)</Label>
            </div>
            
            <div className="space-y-1.5 pt-2">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Sort Order</Label>
              <Input type="number" name="order" value={formData.order} onChange={handleChange} />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 uppercase tracking-widest text-xs font-bold shadow-xl">
            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : "Save Service"}
          </Button>
        </div>
      </div>
    </form>
  );
}
