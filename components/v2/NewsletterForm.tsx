"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { newsletterSchema, type NewsletterValues } from "@/lib/v2/schemas";

export default function NewsletterForm() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema), defaultValues: { email: "" } });

  const onSubmit = async (values: NewsletterValues) => {
    setStatus(null);
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json();
      setStatus({ ok: !!data.success, text: data.success ? "Thank you — you're subscribed." : data.message || "Please try again." });
      if (data.success) reset();
    } catch {
      setStatus({ ok: false, text: "Network error. Please try again." });
    }
  };

  return (
    <div className="w-full min-w-0 flex-[0_1_460px]">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex items-center gap-2 border-b border-ivory">
        <label htmlFor="v2-newsletter" className="sr-only">Email address</label>
        <input
          id="v2-newsletter"
          type="email"
          placeholder="Your email address"
          aria-invalid={!!errors.email}
          {...register("email")}
          className="min-w-0 flex-1 bg-transparent py-3.5 font-garamond text-lg text-ivory outline-none placeholder:text-[#8C7F73]"
        />
        <button type="submit" disabled={isSubmitting} className="flex min-h-12 items-center gap-2.5 pl-2 font-jost text-[11px] font-medium uppercase tracking-[0.2em] text-ivory hover:text-sand disabled:opacity-60">
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <>Subscribe <ArrowRight className="size-4" strokeWidth={1.5} /></>}
        </button>
      </form>
      <p role="status" className={`mt-2 min-h-5 font-garamond text-[15px] ${errors.email || (status && !status.ok) ? "text-[#E9A49B]" : "text-sand"}`}>
        {errors.email?.message ?? status?.text}
      </p>
    </div>
  );
}
