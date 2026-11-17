"use client";

import React, { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { Loader2, ArrowUpRight, Sparkles, CheckCircle2, Stethoscope } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { findConcern } from "@/lib/concerns";

const CALLBACK_TIMES = ["Morning (9am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 8pm)"];

const CONCERN_OPTIONS = [
  "Acne - All Types",
  "Pigmentation",
  "Acne Scars",
  "HIFU - Non Invasive Fat loss Program",
  "Treatment for Pigmented Areas",
  "Stretch Marks Healing Program",
  "Hair Loss",
  "Hair Growth",
  "Hair Loss + Hair Growth",
  "Fat loss (Inch loss) Program",
  "Weight loss Program",
  "Reversal of All Symptoms Program",
  "Reversal of Symptoms + Fat loss",
];

function BookConsultationInner({ defaultService, fee }: { defaultService?: string; fee?: number }) {
  const searchParams = useSearchParams();

  // Structured booking context carried over from a treatment's detail page
  const serviceId = defaultService ? undefined : searchParams.get("serviceId");
  const serviceName = defaultService || searchParams.get("serviceName");
  const serviceSlug = searchParams.get("serviceSlug") || "";
  const serviceCategory = searchParams.get("serviceCategory") || "";
  const variantName = searchParams.get("variantName") || "";
  const variantArea = searchParams.get("variantArea") || "";
  const variantSessions = searchParams.get("variantSessions") || "";
  const variantPrice = searchParams.get("variantPrice") || "";
  const isCustomPricing = searchParams.get("customPricing") === "true";

  const hasLockedService = !!(serviceId && serviceName);

  // Concern-led lead flow: /contact?concern=<id>&area=<area>
  const concern = defaultService ? undefined : findConcern(searchParams.get("concern"));
  const initialArea = searchParams.get("area") || "";
  const [areaOfConcern, setAreaOfConcern] = useState(
    concern?.areas?.includes(initialArea) ? initialArea : concern?.areas?.[0] || ""
  );
  const [callbackTime, setCallbackTime] = useState("");

  const [selectedConcern, setSelectedConcern] = useState("");

  // Online payment via PhonePe. The amount shown here is display-only; the server re-prices it.
  const packagePrice = hasLockedService && !isCustomPricing ? Number(variantPrice) || 0 : 0;
  const PAY_OPTIONS = [
    ...(fee ? [{ value: "consultation", label: `Pay ₹${fee.toLocaleString("en-IN")} consultation fee now` }] : []),
    ...(packagePrice > 0 ? [{ value: "package", label: `Pay full package ₹${packagePrice.toLocaleString("en-IN")} now` }] : []),
    { value: "", label: "Pay later at the clinic" },
  ];
  // No fee passed (e.g. a page that doesn't offer payment) → the form stays a plain lead form
  const [pay, setPay] = useState(fee ? "consultation" : "");
  const payAmount = pay === "package" ? packagePrice : pay === "consultation" ? fee ?? 0 : 0;

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [error, setError] = useState("");



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const effectiveServiceOfInterest = concern
      ? `${concern.title}${areaOfConcern ? ` — ${areaOfConcern}` : ""}`
      : hasLockedService
      ? `${serviceName}${variantName ? ` — ${variantName}` : ""}`
      : selectedConcern || "Other / Not Sure";

    const missing = concern
      ? !formData.name || !formData.phone || !formData.message.trim()
      : !formData.name || !formData.email || !formData.phone || (!hasLockedService && !selectedConcern);
    if (missing) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...formData,
        serviceOfInterest: effectiveServiceOfInterest,
        callbackTime,
        pay: pay || undefined,
        ...(concern
          ? { concern: concern.title, areaOfConcern }
          : hasLockedService
          ? {
              serviceId,
              serviceName,
              serviceSlug,
              serviceCategory,
              variantName,
              variantArea,
              variantSessions,
              variantPrice,
              isCustomPricing,
            }
          : {}),
      };

      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success && data.redirectUrl) {
        window.location.assign(data.redirectUrl); // PhonePe checkout; it returns to /payment/status
        return;
      }
      if (data.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
        setSelectedConcern("");
        setCallbackTime("");
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">

      {/* Left Column: Text & Context */}
      <div className="lg:col-span-5 flex flex-col justify-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-bold text-primary mb-6"
        >
          <Sparkles size={12} className="fill-current" /> Begin Your Journey
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-[1.1] mb-6 tracking-tight"
        >
          Reserve Your<br />
          <span className="italic text-muted-foreground">Consultation.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-muted-foreground text-lg leading-relaxed mb-10 font-light max-w-md"
        >
          Our clinical experts will carefully assess your needs and design a personalized protocol tailored precisely to your goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="p-6 bg-background rounded-3xl border border-border shadow-sm max-w-sm"
        >
          <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-foreground mb-3">What to expect</h4>
          <ul className="space-y-3">
            {["In-depth skin & hair analysis", "Personalized treatment roadmap", "Transparent pricing & sessions"].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 size={16} className="text-primary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Right Column: Premium Form */}
      <div className="lg:col-span-7">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-background rounded-[2.5rem] p-8 md:p-12 border border-border shadow-2xl relative overflow-hidden"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-20 relative">

              {/* Firecracker (Fataka) Particles */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: 0,
                    scale: [0, 1, 0.5],
                    x: (Math.random() - 0.5) * 300,
                    y: (Math.random() - 0.5) * 300,
                  }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: ['#ca8a04', '#eab308', '#fef08a', '#10b981', '#ef4444', '#3b82f6'][Math.floor(Math.random() * 6)]
                  }}
                />
              ))}

              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
                className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 relative z-10"
              >
                <CheckCircle2 size={40} className="text-primary" />
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="font-serif text-3xl font-bold text-foreground mb-4 relative z-10"
              >
                Request Received.
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="text-muted-foreground max-w-sm mx-auto mb-10 relative z-10"
              >
                Thank you for reaching out. A member of our concierge team will contact you shortly to schedule your consultation.
              </motion.p>

              <button
                onClick={() => setSubmitted(false)}
                className="text-xs uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors relative z-10"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Full Name *</label>
                  <input
                    type="text" name="name" required
                    value={formData.name} onChange={handleChange}
                    className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none"
                    placeholder="Jane Doe"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Phone / WhatsApp *</label>
                  <input
                    type="tel" name="phone" required
                    value={formData.phone} onChange={handleChange}
                    className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none"
                    placeholder="+91 97735 79126"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Email Address {concern ? "(Optional)" : "*"}</label>
                <input
                  type="email" name="email" required={!concern}
                  value={formData.email} onChange={handleChange}
                  className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none"
                  placeholder="jane@example.com"
                />
              </div>

              {concern ? (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Selected Concern</label>
                    <div className="flex items-center gap-4 bg-primary/5 border border-primary/20 px-5 py-4 rounded-xl">
                      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary shrink-0">
                        <Stethoscope size={16} />
                      </div>
                      <p className="font-serif text-base font-medium text-foreground leading-snug">{concern.title}</p>
                    </div>
                  </div>
                  {concern.areas && (
                    <div className="flex flex-col gap-2">
                      <label htmlFor="areaOfConcern" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Area of Concern *</label>
                      <select
                        id="areaOfConcern" required
                        value={areaOfConcern}
                        onChange={(e) => setAreaOfConcern(e.target.value)}
                        className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none appearance-none"
                      >
                        {concern.areas.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              ) : hasLockedService ? (
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Booking Summary</label>
                  <div className="flex items-start gap-4 bg-primary/5 border border-primary/20 px-5 py-4 rounded-xl">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary shrink-0">
                      <Stethoscope size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base font-medium text-foreground leading-snug">{serviceName}</p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-muted-foreground">
                        {variantArea && <span>{variantArea}</span>}
                        {variantSessions && <span>{variantSessions} Sessions</span>}
                        {isCustomPricing ? (
                          <span className="font-semibold text-primary">Custom Pricing</span>
                        ) : variantPrice ? (
                          <span className="font-semibold text-primary">₹{Number(variantPrice).toLocaleString("en-IN")}</span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Treatment of Interest *</label>
                  <select
                    required
                    value={selectedConcern}
                    onChange={(e) => setSelectedConcern(e.target.value)}
                    className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none appearance-none"
                  >
                    <option value="" disabled>Select a concern...</option>
                    {CONCERN_OPTIONS.map((concern) => (
                      <option key={concern} value={concern}>{concern}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">
                  {concern ? "Tell us your concern in detail *" : "Additional Notes (Optional)"}
                </label>
                <textarea
                  name="message" rows={4} required={!!concern}
                  value={formData.message} onChange={handleChange}
                  className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none resize-none"
                  placeholder={concern ? "How long, how severe, anything you have tried before..." : "Tell us a bit about your goals..."}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="callbackTime" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Preferred Callback Time (Optional)</label>
                <select
                  id="callbackTime"
                  value={callbackTime}
                  onChange={(e) => setCallbackTime(e.target.value)}
                  className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-5 py-4 rounded-xl text-sm transition-all outline-none appearance-none"
                >
                  <option value="">Any time</option>
                  {CALLBACK_TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {PAY_OPTIONS.length > 1 && <fieldset className="flex flex-col gap-2">
                <legend className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1 mb-2">Payment</legend>
                {PAY_OPTIONS.map((o) => (
                  <label key={o.value} className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm cursor-pointer border transition-all ${pay === o.value ? "bg-primary/5 border-primary/30" : "bg-muted/50 border-transparent"}`}>
                    <input type="radio" name="pay" value={o.value} checked={pay === o.value} onChange={() => setPay(o.value)} className="accent-primary" />
                    {o.label}
                  </label>
                ))}
                {payAmount > 0 && <p className="text-[11px] text-muted-foreground ml-1">Secure payment via PhonePe — UPI, cards and net banking.</p>}
              </fieldset>}

              {error && (
                <p className="text-red-500 text-xs font-medium ml-1">{error}</p>
              )}

              <button
                type="submit" disabled={loading}
                className="group w-full flex items-center justify-center gap-3 bg-black dark:bg-white hover:bg-black/90 dark:hover:bg-white/90 text-white !text-white dark:text-black dark:!text-black py-5 rounded-2xl transition-all duration-300 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin text-white !text-white dark:text-black dark:!text-black" />
                ) : (
                  <span className="flex items-center gap-2 text-white !text-white dark:text-black dark:!text-black font-bold text-xs uppercase tracking-[0.2em]">
                    {payAmount > 0 ? `Pay ₹${payAmount.toLocaleString("en-IN")} & Book` : "Submit Request"} <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                )}
              </button>
              <p className="text-center text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-2">
                Secure & Confidential
              </p>

            </form>
          )}
        </motion.div>
      </div>

    </div>
  );
}

export default function BookConsultation({ defaultService, fee }: { defaultService?: string; fee?: number }) {
  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/30 border-t border-border/40 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <Suspense fallback={<div className="h-[600px] w-full flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
        <BookConsultationInner defaultService={defaultService} fee={fee} />
      </Suspense>
    </section>
  );
}
