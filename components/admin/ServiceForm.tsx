"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Trash2 } from "lucide-react";

interface ServiceFormProps {
  initialData?: any;
}

export default function ServiceForm({ initialData }: ServiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // --- Basic State ---
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    category: initialData?.category || "face",
    suitableFor: initialData?.suitableFor || "Male & Female",
    duration: initialData?.duration || "",
    image: initialData?.image || "",
    isSignature: initialData?.isSignature || false,
    isActive: initialData?.isActive ?? true,
    order: initialData?.order || 0,
  });

  // --- Complex State ---
  const [variants, setVariants] = useState<any[]>(initialData?.variants || []);
  const [benefits, setBenefits] = useState<any[]>(initialData?.benefits || []);
  const [idealCandidates, setIdealCandidates] = useState<string[]>(initialData?.idealCandidates || []);
  const [notRecommendedFor, setNotRecommendedFor] = useState<string[]>(initialData?.notRecommendedFor || []);
  const [faqs, setFaqs] = useState<any[]>(initialData?.faqs || []);
  
  const [protocol, setProtocol] = useState({
    recommendedProgram: initialData?.treatmentProtocol?.recommendedProgram || "",
    frequency: initialData?.treatmentProtocol?.frequency || "",
    completeCourse: initialData?.treatmentProtocol?.completeCourse || "",
    combinationTreatments: initialData?.treatmentProtocol?.combinationTreatments || ""
  });
  
  const [beforeTreatment, setBeforeTreatment] = useState<string[]>(initialData?.beforeTreatment || []);
  const [afterTreatment, setAfterTreatment] = useState<string[]>(initialData?.afterTreatment || []);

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

    const baseFields = `
      name: ${JSON.stringify(formData.name)}
      slug: ${JSON.stringify(formData.slug)}
      description: ${JSON.stringify(formData.description)}
      category: ${JSON.stringify(formData.category)}
      suitableFor: ${JSON.stringify(formData.suitableFor)}
      duration: ${JSON.stringify(formData.duration)}
      image: ${JSON.stringify(formData.image)}
      isSignature: ${formData.isSignature}
      order: ${formData.order}
      isActive: ${formData.isActive}
      
      variants: [${variants.map(v => `{ name: ${JSON.stringify(v.name)}, price: ${v.price}, label: ${v.label ? JSON.stringify(v.label) : 'null'} }`).join(',')}]
      benefits: [${benefits.map(b => `{ category: ${JSON.stringify(b.category)}, items: ${JSON.stringify(b.items)} }`).join(',')}]
      faqs: [${faqs.map(f => `{ question: ${JSON.stringify(f.question)}, answer: ${JSON.stringify(f.answer)} }`).join(',')}]
      idealCandidates: ${JSON.stringify(idealCandidates)}
      notRecommendedFor: ${JSON.stringify(notRecommendedFor)}
      beforeTreatment: ${JSON.stringify(beforeTreatment)}
      afterTreatment: ${JSON.stringify(afterTreatment)}
      treatmentProtocol: {
        recommendedProgram: ${JSON.stringify(protocol.recommendedProgram)},
        frequency: ${JSON.stringify(protocol.frequency)},
        completeCourse: ${JSON.stringify(protocol.completeCourse)},
        combinationTreatments: ${JSON.stringify(protocol.combinationTreatments)}
      }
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

  // Generic Array Handlers
  const handleStringArrayChange = (setFn: any, index: number, value: string) => {
    setFn((prev: string[]) => prev.map((item, i) => (i === index ? value : item)));
  };
  const addStringArrayItem = (setFn: any) => setFn((prev: string[]) => [...prev, ""]);
  const removeStringArrayItem = (setFn: any, index: number) => setFn((prev: string[]) => prev.filter((_, i) => i !== index));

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
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Description *</Label>
              <textarea required name="description" value={formData.description} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-32 resize-none" />
            </div>
            
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Duration</Label>
              <Input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 45–60 Minutes" />
            </div>
          </div>

          {/* Variants */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Pricing Variants</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => setVariants(prev => [...prev, { name: "", price: 0, label: "" }])}>
                <Plus size={14} className="mr-1" /> Add Variant
              </Button>
            </div>
            {variants.map((variant, i) => (
              <div key={i} className="flex items-end gap-3 p-4 bg-muted/50 rounded-lg">
                <div className="flex-1 space-y-1.5">
                  <Label className="text-xs">Variant Name (e.g. 6 Sessions)</Label>
                  <Input value={variant.name} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, name: e.target.value } : v))} />
                </div>
                <div className="flex-1 space-y-1.5">
                  <Label className="text-xs">Price (Numeric)</Label>
                  <Input type="number" value={variant.price} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, price: Number(e.target.value) } : v))} />
                </div>
                <div className="flex-1 space-y-1.5">
                  <Label className="text-xs">Label (e.g. Starting From)</Label>
                  <Input value={variant.label} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, label: e.target.value } : v))} />
                </div>
                <Button type="button" variant="ghost" className="text-destructive px-2" onClick={() => setVariants(prev => prev.filter((_, idx) => idx !== i))}>
                  <Trash2 size={16} />
                </Button>
              </div>
            ))}
          </div>

          {/* Protocol */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Treatment Protocol</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs">Recommended Program</Label>
                <Input value={protocol.recommendedProgram} onChange={e => setProtocol(p => ({ ...p, recommendedProgram: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Frequency</Label>
                <Input value={protocol.frequency} onChange={e => setProtocol(p => ({ ...p, frequency: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Complete Course</Label>
                <Input value={protocol.completeCourse} onChange={e => setProtocol(p => ({ ...p, completeCourse: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Combination Treatments</Label>
                <Input value={protocol.combinationTreatments} onChange={e => setProtocol(p => ({ ...p, combinationTreatments: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">FAQs</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => setFaqs(prev => [...prev, { question: "", answer: "" }])}>
                <Plus size={14} className="mr-1" /> Add FAQ
              </Button>
            </div>
            {faqs.map((faq, i) => (
              <div key={i} className="flex flex-col gap-3 p-4 bg-muted/50 rounded-lg relative">
                <Button type="button" variant="ghost" className="absolute top-2 right-2 text-destructive px-2" onClick={() => setFaqs(prev => prev.filter((_, idx) => idx !== i))}>
                  <Trash2 size={16} />
                </Button>
                <div className="space-y-1.5 pr-8">
                  <Label className="text-xs">Question</Label>
                  <Input value={faq.question} onChange={e => setFaqs(prev => prev.map((f, idx) => idx === i ? { ...f, question: e.target.value } : f))} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Answer</Label>
                  <textarea value={faq.answer} onChange={e => setFaqs(prev => prev.map((f, idx) => idx === i ? { ...f, answer: e.target.value } : f))} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-20 resize-none" />
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Configuration</h2>
            
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Category *</Label>
              <select required name="category" value={formData.category} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="face">Face</option>
                <option value="skin">Skin</option>
                <option value="hair">Hair</option>
                <option value="body">Body</option>
                <option value="iv-therapy">IV Therapy</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Suitable For *</Label>
              <select name="suitableFor" value={formData.suitableFor} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="Male & Female">Male & Female</option>
                <option value="Men Only">Men Only</option>
                <option value="Women Only">Women Only</option>
              </select>
            </div>

            <div className="space-y-1.5 opacity-60">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">URL Slug</Label>
              <Input type="text" name="slug" value={formData.slug} disabled className="font-mono text-xs bg-muted cursor-not-allowed" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Service Image</Label>
              <div className="flex flex-col gap-3">
                {formData.image && (
                  <div className="relative w-full aspect-[4/5] rounded-md overflow-hidden border border-border">
                    <img src={formData.image} alt="Preview" className="object-cover w-full h-full" />
                  </div>
                )}
                <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} />
                <Input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="Image URL..." />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isSignature" name="isSignature" checked={formData.isSignature} onChange={handleChange} className="w-4 h-4" />
              <Label htmlFor="isSignature">Signature Service</Label>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isActive" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-4 h-4" />
              <Label htmlFor="isActive">Active (Visible)</Label>
            </div>
          </div>
          
          {/* Candidates */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
             <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Ideal Candidates</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setIdealCandidates)}><Plus size={14}/></Button>
            </div>
            {idealCandidates.map((item, i) => (
              <div key={i} className="flex gap-2">
                <Input value={item} onChange={e => handleStringArrayChange(setIdealCandidates, i, e.target.value)} />
                <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setIdealCandidates, i)}><Trash2 size={14}/></Button>
              </div>
            ))}
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 uppercase tracking-widest text-xs font-bold shadow-xl sticky bottom-6">
            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : "Save Service"}
          </Button>
        </div>
      </div>
    </form>
  );
}
