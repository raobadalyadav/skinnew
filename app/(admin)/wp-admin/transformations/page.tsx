"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Trash2, Edit, Plus, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pagination } from "@/components/ui/pagination";
import Image from "next/image";

interface Transformation {
  id: string;
  name: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  createdAt: string;
}

export default function TransformationsAdminPage() {
  const { status } = useSession();
  const router = useRouter();
  const [transformations, setTransformations] = useState<Transformation[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 9; // use 9 since it's a grid (3 columns)

  // Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", title: "", beforeImage: "", afterImage: "" });
  const [uploadingBefore, setUploadingBefore] = useState(false);
  const [uploadingAfter, setUploadingAfter] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    } else if (status === "authenticated") {
      fetchTransformations();
    }
  }, [status, router, currentPage]);

  const fetchTransformations = async () => {
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query {
              getTransformations(page: ${currentPage}, limit: ${limit}) {
                data {
                  id
                  name
                  title
                  beforeImage
                  afterImage
                  createdAt
                }
                meta {
                  totalPages
                }
              }
            }
          `,
        }),
      });
      const data = await res.json();
      if (data.data?.getTransformations) {
        setTransformations(data.data.getTransformations.data);
        setTotalPages(data.data.getTransformations.meta.totalPages);
      }
    } catch (err) {
      console.error("Failed to fetch transformations", err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "before" | "after") => {
    if (!e.target.files?.[0]) return;
    const file = e.target.files[0];
    
    if (type === "before") setUploadingBefore(true);
    else setUploadingAfter(true);
    
    const formDataPayload = new FormData();
    formDataPayload.append("file", file);
    
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formDataPayload,
      });
      const data = await res.json();
      
      if (res.ok && data.url) {
        setFormData(prev => ({ ...prev, [type === "before" ? "beforeImage" : "afterImage"]: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      alert("Failed to upload image");
    } finally {
      if (type === "before") setUploadingBefore(false);
      else setUploadingAfter(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.title || !formData.beforeImage || !formData.afterImage) {
      alert("Please fill all fields and upload both images");
      return;
    }

    const mutation = editingId
      ? `mutation { updateTransformation(id: "${editingId}", input: { name: "${formData.name}", title: "${formData.title}", beforeImage: "${formData.beforeImage}", afterImage: "${formData.afterImage}" }) { id } }`
      : `mutation { createTransformation(input: { name: "${formData.name}", title: "${formData.title}", beforeImage: "${formData.beforeImage}", afterImage: "${formData.afterImage}" }) { id } }`;

    try {
      await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation }),
      });
      setIsDialogOpen(false);
      fetchTransformations();
    } catch (err) {
      alert("Failed to save transformation");
    }
  };

  const deleteTransformation = async (id: string) => {
    if (!confirm("Are you sure you want to delete this transformation?")) return;
    try {
      await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `mutation { deleteTransformation(id: "${id}") }`,
        }),
      });
      setTransformations(transformations.filter((t) => t.id !== id));
    } catch (err) {
      alert("Failed to delete transformation");
    }
  };

  const openNewDialog = () => {
    setEditingId(null);
    setFormData({ name: "", title: "", beforeImage: "", afterImage: "" });
    setIsDialogOpen(true);
  };

  const openEditDialog = (t: Transformation) => {
    setEditingId(t.id);
    setFormData({ name: t.name, title: t.title, beforeImage: t.beforeImage, afterImage: t.afterImage });
    setIsDialogOpen(true);
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-muted-foreground font-medium">
        Loading…
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground tracking-tight">Transformations</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your before and after case studies.
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button onClick={openNewDialog} className="gap-2 shadow-sm uppercase tracking-wider font-bold text-xs h-10 px-5">
            <Plus size={16} />
            Add Transformation
          </Button>

          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">
                {editingId ? "Edit Transformation" : "New Transformation"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Patient / Case Name</Label>
                  <Input 
                    required 
                    placeholder="e.g. Lip Filler Restoration" 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Treatment Title</Label>
                  <Input 
                    required 
                    placeholder="e.g. 1ml Dermal Filler" 
                    value={formData.title} 
                    onChange={e => setFormData({ ...formData, title: e.target.value })} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Before Image */}
                <div className="space-y-2">
                  <Label>Before Image</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center relative overflow-hidden bg-muted/20 min-h-[250px]">
                    {formData.beforeImage ? (
                      <Image src={formData.beforeImage} alt="Before" fill className="object-cover" />
                    ) : (
                      <ImageIcon size={32} className="text-muted-foreground/50 mb-2" />
                    )}
                    <div className={`absolute inset-0 bg-background/50 flex items-center justify-center transition-opacity ${formData.beforeImage ? "opacity-0 hover:opacity-100" : ""}`}>
                      <Label className="cursor-pointer bg-primary text-primary-foreground px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2">
                        {uploadingBefore ? <Loader2 size={14} className="animate-spin" /> : "Upload"}
                        <Input type="file" className="hidden" accept="image/*" onChange={e => handleImageUpload(e, "before")} disabled={uploadingBefore} />
                      </Label>
                    </div>
                  </div>
                </div>

                {/* After Image */}
                <div className="space-y-2">
                  <Label>After Image</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center relative overflow-hidden bg-muted/20 min-h-[250px]">
                    {formData.afterImage ? (
                      <Image src={formData.afterImage} alt="After" fill className="object-cover" />
                    ) : (
                      <ImageIcon size={32} className="text-muted-foreground/50 mb-2" />
                    )}
                    <div className={`absolute inset-0 bg-background/50 flex items-center justify-center transition-opacity ${formData.afterImage ? "opacity-0 hover:opacity-100" : ""}`}>
                      <Label className="cursor-pointer bg-primary text-primary-foreground px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2">
                        {uploadingAfter ? <Loader2 size={14} className="animate-spin" /> : "Upload"}
                        <Input type="file" className="hidden" accept="image/*" onChange={e => handleImageUpload(e, "after")} disabled={uploadingAfter} />
                      </Label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-border">
                <Button type="submit" className="uppercase tracking-wider font-bold text-xs">
                  {editingId ? "Save Changes" : "Create Transformation"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Grid of Transformations */}
      {transformations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-border rounded-xl bg-card text-muted-foreground gap-2">
          <ImageIcon size={32} className="text-muted-foreground/50" />
          <p className="text-sm">No transformations found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transformations.map((t) => (
            <div key={t.id} className="border border-border rounded-xl bg-card overflow-hidden shadow-sm group relative flex flex-col">
              <div className="flex-1 p-4 grid grid-cols-2 gap-2">
                <div className="relative aspect-[3/4] rounded-md overflow-hidden bg-muted">
                  <Image src={t.beforeImage} alt="Before" fill className="object-cover" />
                  <div className="absolute top-2 left-2 bg-background/80 backdrop-blur text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded">Before</div>
                </div>
                <div className="relative aspect-[3/4] rounded-md overflow-hidden bg-muted">
                  <Image src={t.afterImage} alt="After" fill className="object-cover" />
                  <div className="absolute top-2 right-2 bg-background/80 backdrop-blur text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded text-primary">After</div>
                </div>
              </div>
              <div className="p-4 border-t border-border/50 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg leading-tight">{t.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{t.title}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={() => openEditDialog(t)} className="h-8 w-8 text-muted-foreground hover:text-primary">
                    <Edit size={14} />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteTransformation(t.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {transformations.length > 0 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={(page) => setCurrentPage(page)} 
        />
      )}
    </div>
  );
}
