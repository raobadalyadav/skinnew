"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Trash2, X } from "lucide-react";

interface ServiceFormProps {
  initialData?: any;
}

const CATEGORY_OPTIONS = ["face", "skin", "hair", "body", "iv-therapy"];
const SIGNATURE_CATEGORY_OPTIONS = [
  { value: "", label: "— None —" },
  { value: "stem-cell-iv-drips", label: "Stem Cell IV Drips" },
  { value: "face", label: "Face" },
  { value: "skin", label: "Skin" },
  { value: "hair", label: "Hair" },
  { value: "fat-loss", label: "Non-Invasive Fat Loss" },
];

export default function ServiceForm({ initialData }: ServiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingGif, setUploadingGif] = useState<"women" | "men" | null>(null);

  // --- Basic State ---
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    tagline: initialData?.tagline || "",
    offerLabel: initialData?.offerLabel || "",
    category: initialData?.category || "face",
    signatureCategory: initialData?.signatureCategory || "",
    suitableFor: initialData?.suitableFor || "Male & Female",
    duration: initialData?.duration || "",
    image: initialData?.image || "",
    isSignature: initialData?.isSignature || false,
    isCustomPricing: initialData?.isCustomPricing || false,
    isActive: initialData?.isActive ?? true,
    order: initialData?.order || 0,
    seoTitle: initialData?.seoTitle || "",
    seoDescription: initialData?.seoDescription || "",
    focusKeyword: initialData?.focusKeyword || "",
    seoIntro: initialData?.seoIntro || "",
    seoWhatIsIt: initialData?.seoWhatIsIt || "",
    seoWhatToExpect: initialData?.seoWhatToExpect || "",
    seoCostNote: initialData?.seoCostNote || "",
    seoWhyBookWithUs: initialData?.seoWhyBookWithUs || "",
  });

  // --- Complex State ---
  const [gifsWomen, setGifsWomen] = useState<string[]>(initialData?.gifsWomen || []);
  const [gifsMen, setGifsMen] = useState<string[]>(initialData?.gifsMen || []);
  const [variants, setVariants] = useState<any[]>(initialData?.variants || []);
  const [benefits, setBenefits] = useState<any[]>(initialData?.benefits || []);
  const [bestFor, setBestFor] = useState<string[]>(initialData?.bestFor || []);
  const [idealCandidates, setIdealCandidates] = useState<string[]>(initialData?.idealCandidates || []);
  const [notRecommendedFor, setNotRecommendedFor] = useState<string[]>(initialData?.notRecommendedFor || []);
  const [keyIngredients, setKeyIngredients] = useState<string[]>(initialData?.keyIngredients || []);
  const [faqs, setFaqs] = useState<any[]>(initialData?.faqs || []);

  const [protocol, setProtocol] = useState({
    recommendedProgram: initialData?.treatmentProtocol?.recommendedProgram || "",
    frequency: initialData?.treatmentProtocol?.frequency || "",
    duration: initialData?.treatmentProtocol?.duration || "",
    downtime: initialData?.treatmentProtocol?.downtime || "",
    completeCourse: initialData?.treatmentProtocol?.completeCourse || "",
    combinationTreatments: initialData?.treatmentProtocol?.combinationTreatments || "",
  });

  const [beforeTreatment, setBeforeTreatment] = useState<string[]>(initialData?.beforeTreatment || []);
  const [afterTreatment, setAfterTreatment] = useState<string[]>(initialData?.afterTreatment || []);
  const [secondaryKeywords, setSecondaryKeywords] = useState<string[]>(initialData?.secondaryKeywords || []);
  const [seoHowItWorks, setSeoHowItWorks] = useState<string[]>(initialData?.seoHowItWorks || []);
  const [seoWhoItsFor, setSeoWhoItsFor] = useState<string[]>(initialData?.seoWhoItsFor || []);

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
    const formDataPayload = new FormData();
    formDataPayload.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formDataPayload,
      });
      const data = await res.json();

      if (res.ok && data.url) {
        setFormData((prev) => ({ ...prev, image: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch {
      alert("Failed to upload image");
    }
  };

  const handleGifUpload = async (e: React.ChangeEvent<HTMLInputElement>, gender: "women" | "men") => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingGif(gender);

    const setFn = gender === "women" ? setGifsWomen : setGifsMen;

    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const formDataPayload = new FormData();
        formDataPayload.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: formDataPayload });
        const data = await res.json();
        if (res.ok && data.url) {
          uploaded.push(data.url);
        }
      }
      setFn((prev) => [...prev, ...uploaded]);
    } catch {
      alert(`Failed to upload ${gender} GIFs`);
    } finally {
      setUploadingGif(null);
      e.target.value = "";
    }
  };

  const removeGif = (gender: "women" | "men", index: number) => {
    const setFn = gender === "women" ? setGifsWomen : setGifsMen;
    setFn((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const gqlStr = (v: any) => JSON.stringify(v ?? "");
    const gqlStrArr = (v: string[]) => JSON.stringify(v ?? []);

    const baseFields = `
      name: ${gqlStr(formData.name)}
      slug: ${gqlStr(formData.slug)}
      description: ${gqlStr(formData.description)}
      tagline: ${gqlStr(formData.tagline)}
      offerLabel: ${gqlStr(formData.offerLabel)}
      category: ${gqlStr(formData.category)}
      signatureCategory: ${formData.signatureCategory ? gqlStr(formData.signatureCategory) : "null"}
      suitableFor: ${gqlStr(formData.suitableFor)}
      duration: ${gqlStr(formData.duration)}
      image: ${gqlStr(formData.image)}
      gifsWomen: ${gqlStrArr(gifsWomen)}
      gifsMen: ${gqlStrArr(gifsMen)}
      isSignature: ${formData.isSignature}
      isCustomPricing: ${formData.isCustomPricing}
      order: ${formData.order}
      isActive: ${formData.isActive}

      variants: [${variants.map(v => `{
        name: ${gqlStr(v.name)},
        price: ${Number(v.price) || 0},
        label: ${v.label ? gqlStr(v.label) : "null"},
        area: ${v.area ? gqlStr(v.area) : "null"},
        sessions: ${v.sessions ? Number(v.sessions) : "null"},
        duration: ${v.duration ? gqlStr(v.duration) : "null"},
        bestFor: ${gqlStrArr(Array.isArray(v.bestFor) ? v.bestFor : (v.bestFor ? String(v.bestFor).split(",").map((s: string) => s.trim()).filter(Boolean) : []))}
      }`).join(',')}]
      benefits: [${benefits.map(b => `{ category: ${gqlStr(b.category)}, items: ${gqlStrArr(Array.isArray(b.items) ? b.items : String(b.items || "").split(",").map((s: string) => s.trim()).filter(Boolean))} }`).join(',')}]
      bestFor: ${gqlStrArr(bestFor)}
      faqs: [${faqs.map(f => `{ question: ${gqlStr(f.question)}, answer: ${gqlStr(f.answer)} }`).join(',')}]
      idealCandidates: ${gqlStrArr(idealCandidates)}
      notRecommendedFor: ${gqlStrArr(notRecommendedFor)}
      keyIngredients: ${gqlStrArr(keyIngredients)}
      beforeTreatment: ${gqlStrArr(beforeTreatment)}
      afterTreatment: ${gqlStrArr(afterTreatment)}
      treatmentProtocol: {
        recommendedProgram: ${gqlStr(protocol.recommendedProgram)},
        frequency: ${gqlStr(protocol.frequency)},
        duration: ${gqlStr(protocol.duration)},
        downtime: ${gqlStr(protocol.downtime)},
        completeCourse: ${gqlStr(protocol.completeCourse)},
        combinationTreatments: ${gqlStr(protocol.combinationTreatments)}
      }

      seoTitle: ${gqlStr(formData.seoTitle)}
      seoDescription: ${gqlStr(formData.seoDescription)}
      focusKeyword: ${gqlStr(formData.focusKeyword)}
      secondaryKeywords: ${gqlStrArr(secondaryKeywords)}
      seoIntro: ${gqlStr(formData.seoIntro)}
      seoWhatIsIt: ${gqlStr(formData.seoWhatIsIt)}
      seoHowItWorks: ${gqlStrArr(seoHowItWorks)}
      seoWhoItsFor: ${gqlStrArr(seoWhoItsFor)}
      seoWhatToExpect: ${gqlStr(formData.seoWhatToExpect)}
      seoCostNote: ${gqlStr(formData.seoCostNote)}
      seoWhyBookWithUs: ${gqlStr(formData.seoWhyBookWithUs)}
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
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Tagline</Label>
              <Input type="text" name="tagline" value={formData.tagline} onChange={handleChange} placeholder="Short punchy line for cards" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Offer Label</Label>
              <Input type="text" name="offerLabel" value={formData.offerLabel} onChange={handleChange} placeholder="e.g. Special Offer — Limited Period" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Overview *</Label>
              <textarea required name="description" value={formData.description} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-32 resize-none" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Duration</Label>
              <Input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 45–60 Minutes" />
            </div>
          </div>

          {/* GIFs by Gender */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Treatment GIFs (Him / Her Toggle)</h2>
            <p className="text-xs text-muted-foreground -mt-3">
              Uploaded to Cloudinary. These swap automatically based on the site&apos;s HIM/HER toggle.
            </p>

            {(["women", "men"] as const).map((gender) => {
              const list = gender === "women" ? gifsWomen : gifsMen;
              return (
                <div key={gender} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs uppercase tracking-widest font-semibold">
                      {gender === "women" ? "Her (Women) GIFs" : "Him (Men) GIFs"}
                    </Label>
                    <label className="text-xs font-bold uppercase tracking-widest text-primary cursor-pointer hover:underline">
                      {uploadingGif === gender ? "Uploading..." : "+ Upload GIFs"}
                      <input
                        type="file"
                        accept="image/gif,image/*"
                        multiple
                        className="hidden"
                        disabled={uploadingGif !== null}
                        onChange={(e) => handleGifUpload(e, gender)}
                      />
                    </label>
                  </div>
                  {list.length > 0 ? (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {list.map((url, i) => (
                        <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-border group">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={url} alt={`${gender} gif ${i + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removeGif(gender, i)}
                            className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground/70 italic">No GIFs uploaded yet.</p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Variants */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Pricing Variants</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => setVariants(prev => [...prev, { name: "", price: 0, label: "", area: "", sessions: "", duration: "", bestFor: [] }])}>
                <Plus size={14} className="mr-1" /> Add Variant
              </Button>
            </div>
            <p className="text-xs text-muted-foreground -mt-3">
              For area-based treatments (e.g. Carbon Laser, HIFU), add one variant per Area + Session combo (e.g. &quot;6 Sessions – Full Face&quot;) and set the Area field so the detail page can group them.
            </p>
            {variants.map((variant, i) => (
              <div key={i} className="flex flex-col gap-3 p-4 bg-muted/50 rounded-lg relative">
                <Button type="button" variant="ghost" className="absolute top-2 right-2 text-destructive px-2" onClick={() => setVariants(prev => prev.filter((_, idx) => idx !== i))}>
                  <Trash2 size={16} />
                </Button>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pr-8">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Variant Name *</Label>
                    <Input value={variant.name} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, name: e.target.value } : v))} placeholder="6 Sessions – Full Face" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Price (₹)</Label>
                    <Input type="number" value={variant.price} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, price: Number(e.target.value) } : v))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Sessions (#)</Label>
                    <Input type="number" value={variant.sessions ?? ""} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, sessions: e.target.value } : v))} placeholder="6" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Area (optional)</Label>
                    <Input value={variant.area || ""} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, area: e.target.value } : v))} placeholder="Full Face" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Session Duration</Label>
                    <Input value={variant.duration || ""} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, duration: e.target.value } : v))} placeholder="30–45 Min" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Label</Label>
                    <Input value={variant.label || ""} onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, label: e.target.value } : v))} placeholder="100-Day Program" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Best For (comma separated, area-specific)</Label>
                  <Input
                    value={Array.isArray(variant.bestFor) ? variant.bestFor.join(", ") : (variant.bestFor || "")}
                    onChange={e => setVariants(prev => prev.map((v, idx) => idx === i ? { ...v, bestFor: e.target.value } : v))}
                    placeholder="Pigmentation, Acne, Open Pores"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Benefits</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => setBenefits(prev => [...prev, { category: "", items: [] }])}>
                <Plus size={14} className="mr-1" /> Add Group
              </Button>
            </div>
            {benefits.map((b, i) => (
              <div key={i} className="flex flex-col gap-3 p-4 bg-muted/50 rounded-lg relative">
                <Button type="button" variant="ghost" className="absolute top-2 right-2 text-destructive px-2" onClick={() => setBenefits(prev => prev.filter((_, idx) => idx !== i))}>
                  <Trash2 size={16} />
                </Button>
                <div className="space-y-1.5 pr-8">
                  <Label className="text-xs">Category Label</Label>
                  <Input value={b.category} onChange={e => setBenefits(prev => prev.map((x, idx) => idx === i ? { ...x, category: e.target.value } : x))} placeholder="Skin" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Items (comma separated)</Label>
                  <Input
                    value={Array.isArray(b.items) ? b.items.join(", ") : (b.items || "")}
                    onChange={e => setBenefits(prev => prev.map((x, idx) => idx === i ? { ...x, items: e.target.value } : x))}
                    placeholder="Deep skin cleansing, Improves skin texture"
                  />
                </div>
              </div>
            ))}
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

          {/* Treatment Protocol */}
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
                <Label className="text-xs">Session Duration</Label>
                <Input value={protocol.duration} onChange={e => setProtocol(p => ({ ...p, duration: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Downtime</Label>
                <Input value={protocol.downtime} onChange={e => setProtocol(p => ({ ...p, downtime: e.target.value }))} />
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

          {/* Before / After Treatment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-border pb-3">
                <h2 className="font-serif text-lg text-foreground">Before Treatment</h2>
                <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setBeforeTreatment)}><Plus size={14} /></Button>
              </div>
              {beforeTreatment.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={item} onChange={e => handleStringArrayChange(setBeforeTreatment, i, e.target.value)} />
                  <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setBeforeTreatment, i)}><Trash2 size={14} /></Button>
                </div>
              ))}
            </div>
            <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-border pb-3">
                <h2 className="font-serif text-lg text-foreground">After Treatment</h2>
                <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setAfterTreatment)}><Plus size={14} /></Button>
              </div>
              {afterTreatment.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={item} onChange={e => handleStringArrayChange(setAfterTreatment, i, e.target.value)} />
                  <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setAfterTreatment, i)}><Trash2 size={14} /></Button>
                </div>
              ))}
            </div>
          </div>

          {/* SEO Content */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">SEO Content</h2>
            <p className="text-xs text-muted-foreground -mt-3">
              Long-form landing-page copy for search. Leave blank to fall back to the Overview above.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs">SEO Title (&lt;title&gt; tag)</Label>
                <Input name="seoTitle" value={formData.seoTitle} onChange={handleChange} placeholder="e.g. Carbon Facial Laser Therapy at Home Delhi | Srishti" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Focus Keyword</Label>
                <Input name="focusKeyword" value={formData.focusKeyword} onChange={handleChange} placeholder="carbon laser facial at home" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Meta Description</Label>
              <textarea name="seoDescription" value={formData.seoDescription} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-20 resize-none" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Secondary Keywords (comma separated)</Label>
              <Input
                value={secondaryKeywords.join(", ")}
                onChange={e => setSecondaryKeywords(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                placeholder="carbon laser treatment cost Delhi, pigmentation treatment near me"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Intro Paragraph (under the H1)</Label>
              <textarea name="seoIntro" value={formData.seoIntro} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-20 resize-none" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">&quot;What Is It?&quot; (long-form, replaces Overview when filled)</Label>
              <textarea name="seoWhatIsIt" value={formData.seoWhatIsIt} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-28 resize-none" />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label className="text-xs">How The Treatment Works (ordered steps)</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setSeoHowItWorks)}><Plus size={14} /></Button>
              </div>
              {seoHowItWorks.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={item} onChange={e => handleStringArrayChange(setSeoHowItWorks, i, e.target.value)} />
                  <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setSeoHowItWorks, i)}><Trash2 size={14} /></Button>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label className="text-xs">Who This Is Suited For</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setSeoWhoItsFor)}><Plus size={14} /></Button>
              </div>
              {seoWhoItsFor.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={item} onChange={e => handleStringArrayChange(setSeoWhoItsFor, i, e.target.value)} />
                  <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setSeoWhoItsFor, i)}><Trash2 size={14} /></Button>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">What To Expect</Label>
              <textarea name="seoWhatToExpect" value={formData.seoWhatToExpect} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-24 resize-none" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Cost Note (optional)</Label>
              <textarea name="seoCostNote" value={formData.seoCostNote} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-20 resize-none" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Why Book With Us (use [link text](/path) for internal links)</Label>
              <textarea name="seoWhyBookWithUs" value={formData.seoWhyBookWithUs} onChange={handleChange} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-28 resize-none" />
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <h2 className="font-serif text-xl border-b border-border pb-3 text-foreground">Configuration</h2>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Category *</Label>
              <select required name="category" value={formData.category} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Signature Category</Label>
              <select name="signatureCategory" value={formData.signatureCategory} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                {SIGNATURE_CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <p className="text-[11px] text-muted-foreground">Groups this treatment under one of the 5 Signature Therapy pillars on the public site.</p>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Suitable For *</Label>
              <select name="suitableFor" value={formData.suitableFor} onChange={handleChange} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="Male & Female">Male & Female</option>
                <option value="Men Only">Men Only</option>
                <option value="Women Only">Women Only</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">URL Slug *</Label>
              <Input type="text" name="slug" value={formData.slug} onChange={handleChange} className="font-mono text-xs" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Fallback Image</Label>
              <div className="flex flex-col gap-3">
                {formData.image && (
                  <div className="relative w-full aspect-[4/5] rounded-md overflow-hidden border border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={formData.image} alt="Preview" className="object-cover w-full h-full" />
                  </div>
                )}
                <Input type="file" accept="image/*" onChange={handleImageUpload} />
                <Input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="Image URL..." />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isSignature" name="isSignature" checked={formData.isSignature} onChange={handleChange} className="w-4 h-4" />
              <Label htmlFor="isSignature">Featured on Homepage (Signature)</Label>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isCustomPricing" name="isCustomPricing" checked={formData.isCustomPricing} onChange={handleChange} className="w-4 h-4" />
              <Label htmlFor="isCustomPricing">Customized Pricing (no fixed variants)</Label>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="isActive" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-4 h-4" />
              <Label htmlFor="isActive">Active (Visible)</Label>
            </div>

            <div className="space-y-1.5 pt-2">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Sort Order</Label>
              <Input type="number" name="order" value={formData.order} onChange={handleChange} />
            </div>
          </div>

          {/* Best For */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Best For</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setBestFor)}><Plus size={14} /></Button>
            </div>
            {bestFor.map((item, i) => (
              <div key={i} className="flex gap-2">
                <Input value={item} onChange={e => handleStringArrayChange(setBestFor, i, e.target.value)} />
                <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setBestFor, i)}><Trash2 size={14} /></Button>
              </div>
            ))}
          </div>

          {/* Ideal Candidates */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Ideal Candidates</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setIdealCandidates)}><Plus size={14} /></Button>
            </div>
            {idealCandidates.map((item, i) => (
              <div key={i} className="flex gap-2">
                <Input value={item} onChange={e => handleStringArrayChange(setIdealCandidates, i, e.target.value)} />
                <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setIdealCandidates, i)}><Trash2 size={14} /></Button>
              </div>
            ))}
          </div>

          {/* Not Recommended For */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Not Recommended For</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setNotRecommendedFor)}><Plus size={14} /></Button>
            </div>
            {notRecommendedFor.map((item, i) => (
              <div key={i} className="flex gap-2">
                <Input value={item} onChange={e => handleStringArrayChange(setNotRecommendedFor, i, e.target.value)} />
                <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setNotRecommendedFor, i)}><Trash2 size={14} /></Button>
              </div>
            ))}
          </div>

          {/* Key Ingredients */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="font-serif text-xl text-foreground">Key Ingredients</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => addStringArrayItem(setKeyIngredients)}><Plus size={14} /></Button>
            </div>
            <p className="text-xs text-muted-foreground -mt-3">Mainly for IV Drip / Stem Cell therapies.</p>
            {keyIngredients.map((item, i) => (
              <div key={i} className="flex gap-2">
                <Input value={item} onChange={e => handleStringArrayChange(setKeyIngredients, i, e.target.value)} placeholder="Deer Pear Stem Cells – 30,000 mg" />
                <Button type="button" variant="ghost" onClick={() => removeStringArrayItem(setKeyIngredients, i)}><Trash2 size={14} /></Button>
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
