"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { X, Loader2, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";

const FIRST_SHOW_DELAY_MS = 6 * 1000;   // first popup, shortly after the site loads
const REPEAT_INTERVAL_MS = 2 * 60 * 1000; // then every 2 minutes
const STORAGE_KEY = "sbs_booking_popup_done";

interface ServiceOption {
  _id: string;
  name: string;
  slug: string;
  signatureCategory?: string;
  category: string;
}

export default function BookingPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [stopShowing, setStopShowing] = useState(false);
  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  // Don't nag on the page that already has the full booking form, or in admin
  const shouldSkip = pathname === "/contact" || !!pathname?.startsWith("/wp-admin");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY) === "true") setStopShowing(true);
  }, []);

  useEffect(() => {
    if (shouldSkip || stopShowing) return;
    const firstTimer = setTimeout(() => setIsOpen(true), FIRST_SHOW_DELAY_MS);
    const interval = setInterval(() => setIsOpen(true), REPEAT_INTERVAL_MS);
    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, [shouldSkip, stopShowing]);

  useEffect(() => {
    if (shouldSkip) return;
    fetch("/api/services?limit=100")
      .then((res) => res.json())
      .then((data) => setServiceOptions(Array.isArray(data.data) ? data.data : []))
      .catch(() => {});
  }, [shouldSkip]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const chosenService = serviceOptions.find((s) => s._id === selectedServiceId);
    if (!formData.name || !formData.email || !formData.phone || !selectedServiceId) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          serviceOfInterest: chosenService?.name || "Other / Not Sure",
          ...(chosenService
            ? {
                serviceId: chosenService._id,
                serviceName: chosenService.name,
                serviceSlug: chosenService.slug,
                serviceCategory: chosenService.signatureCategory || chosenService.category,
              }
            : {}),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setStopShowing(true);
        localStorage.setItem(STORAGE_KEY, "true");
        setTimeout(() => setIsOpen(false), 2500);
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (shouldSkip) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-background rounded-[2rem] border border-border shadow-2xl overflow-hidden"
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-muted/60 hover:bg-muted flex items-center justify-center text-foreground transition-colors"
            >
              <X size={16} />
            </button>

            {submitted ? (
              <div className="relative flex flex-col items-center justify-center text-center px-8 py-16 overflow-hidden">
                {/* Firecracker (Pataka) Particles */}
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
                  className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 relative z-10"
                >
                  <CheckCircle2 size={32} className="text-primary" />
                </motion.div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2 relative z-10">Request Received.</h3>
                <p className="text-muted-foreground text-sm relative z-10">Our concierge team will reach out shortly.</p>
              </div>
            ) : (
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-[0.25em] mb-4">
                  <Sparkles size={12} className="fill-current" /> Complimentary Consultation
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground leading-tight mb-2">
                  Reserve Your Consultation
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Let our specialists design a protocol tailored to you — no obligation.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="text" name="name" required placeholder="Full Name"
                    value={formData.name} onChange={handleChange}
                    className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-4 py-3 rounded-xl text-sm transition-all outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="tel" name="phone" required placeholder="Phone"
                      value={formData.phone} onChange={handleChange}
                      className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-4 py-3 rounded-xl text-sm transition-all outline-none"
                    />
                    <input
                      type="email" name="email" required placeholder="Email"
                      value={formData.email} onChange={handleChange}
                      className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-4 py-3 rounded-xl text-sm transition-all outline-none"
                    />
                  </div>
                  <select
                    required
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full bg-muted/50 border border-transparent focus:bg-background focus:border-border px-4 py-3 rounded-xl text-sm transition-all outline-none appearance-none"
                  >
                    <option value="" disabled>Treatment of Interest...</option>
                    {serviceOptions
                      .slice()
                      .sort((a, b) => a.name.localeCompare(b.name))
                      .map((s) => (
                        <option key={s._id} value={s._id}>{s.name}</option>
                      ))}
                  </select>

                  {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

                  <button
                    type="submit" disabled={loading}
                    className="group w-full flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all hover:scale-[1.02] disabled:opacity-70 mt-2"
                  >
                    {loading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <>Book Now <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
