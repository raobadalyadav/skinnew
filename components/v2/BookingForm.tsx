"use client";

import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2, Quote } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { findConcern } from "@/lib/concerns";
import { AGES, bookingSchema, CALLBACK_TIMES, CITIES, GENDERS, type BookingInput, type BookingValues } from "@/lib/v2/schemas";
import { cn } from "@/lib/utils";
import { Display, PillLink, pill } from "./ui";

export interface ConcernOption { id: string; label: string; title: string; areas: string[] }

// Shared underline-field look from the design, applied to shadcn inputs
export const fieldLabel = "font-jost text-[10px] font-medium uppercase leading-tight tracking-[0.16em] text-ink";
export const underline = "h-11 rounded-none border-0 border-b border-silt bg-transparent px-0 font-garamond text-base text-ink shadow-none placeholder:text-taupe/70 focus-visible:border-ink focus-visible:ring-0 aria-invalid:border-[#C62828] aria-invalid:ring-0 dark:bg-transparent";
const errorText = "font-garamond text-[15px] text-[#C62828]";
const chip = "h-auto rounded-full border border-silt bg-transparent px-[18px] py-2.5 font-jost text-[10px] font-medium uppercase tracking-[0.16em] text-ink hover:bg-transparent hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-ivory";
const STEPS = ["Your details", "Your concerns", "Preferences", "Confirmation"];

export default function BookingForm({ concerns, initialConcern = "", initialArea = "" }: { concerns: ConcernOption[]; initialConcern?: string; initialArea?: string }) {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const startAreas = concerns.find((c) => c.id === initialConcern)?.areas ?? [];

  const { control, register, handleSubmit, setValue, reset, formState: { errors, isSubmitting } } = useForm<BookingInput, unknown, BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "", phone: "", email: "", city: undefined as unknown as BookingInput["city"],
      concern: initialConcern, area: startAreas.includes(initialArea) ? initialArea : startAreas[0] ?? "",
      message: "", callbackTime: "", gender: "Female", age: "26–35",
    },
  });
  const concernId = useWatch({ control, name: "concern" });
  const areas = concerns.find((c) => c.id === concernId)?.areas ?? [];

  const onSubmit = async (v: BookingValues) => {
    setServerError("");
    const concern = findConcern(v.concern);
    const payload = {
      name: v.name,
      phone: `+91 ${v.phone}`,
      email: v.email,
      serviceOfInterest: concern ? `${concern.title}${v.area ? ` — ${v.area}` : ""}` : "General consultation",
      ...(concern ? { concern: concern.title, areaOfConcern: v.area } : {}),
      callbackTime: v.callbackTime,
      message: `${v.message}\n\nCity: ${v.city} · Gender: ${v.gender} · Age: ${v.age}`,
    };
    try {
      const res = await fetch("/api/consultation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setSent(true);
    } catch (e) {
      setServerError((e as Error).message || "Something went wrong. Please call +91 97735 79126.");
    }
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-[3] flex-col items-start gap-5 bg-paper px-[5vw] py-14">
        <span className="flex size-12 items-center justify-center rounded-full border border-ink"><Check className="size-[18px]" strokeWidth={1.5} /></span>
        <Display as="h2" className="text-3xl">Thank you — request received</Display>
        <p className="max-w-[460px] font-garamond text-lg text-bark">Our team will get in touch to confirm your consultation slot.</p>
        <div className="flex flex-wrap gap-3">
          <PillLink href="/v2/treatments">Explore treatments</PillLink>
          <button type="button" onClick={() => { reset(); setSent(false); }} className={pill({ tone: "outline" })}>Book another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Book a consultation" className="flex min-w-0 flex-[3] flex-col gap-9 bg-paper px-[5vw] pb-14 pt-12">
      <ol className="flex flex-wrap items-center gap-x-7 gap-y-4">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-2.5">
            <span className={cn("flex size-[34px] items-center justify-center rounded-full font-jost text-[10px] font-medium", i === 0 ? "bg-ink text-ivory" : "border border-[#8A7D70] text-umber")}>{String(i + 1).padStart(2, "0")}</span>
            <span className={cn("font-jost text-[10px] font-medium uppercase tracking-[0.2em]", i === 0 ? "text-ink" : "text-umber")}>{s}</span>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="flex min-w-0 flex-[3] flex-col gap-7">
          <div className="flex flex-col gap-2">
            <Display as="h2" className="text-[clamp(24px,2.4vw,32px)]">Tell us a little about yourself</Display>
            <p className="font-garamond text-base text-bark">This helps us personalise your consultation experience.</p>
          </div>

          <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="bk-name" className={fieldLabel}>Full name *</FieldLabel>
              <Input id="bk-name" autoComplete="name" placeholder="Enter your full name" aria-invalid={!!errors.name} className={underline} {...register("name")} />
              <FieldError className={errorText} errors={[errors.name]} />
            </Field>
            <Field data-invalid={!!errors.phone}>
              <FieldLabel htmlFor="bk-phone" className={fieldLabel}>Phone / WhatsApp *</FieldLabel>
              <div className="flex gap-3">
                <span className={cn(underline, "flex w-14 flex-none items-center")}>+91</span>
                <Input id="bk-phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="Enter your number" aria-invalid={!!errors.phone} className={underline} {...register("phone")} />
              </div>
              <FieldError className={errorText} errors={[errors.phone]} />
            </Field>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="bk-email" className={fieldLabel}>Email (optional)</FieldLabel>
              <Input id="bk-email" type="email" autoComplete="email" placeholder="Enter your email" aria-invalid={!!errors.email} className={underline} {...register("email")} />
              <FieldError className={errorText} errors={[errors.email]} />
            </Field>
            <Controller control={control} name="city" render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="bk-city" className={fieldLabel}>City *</FieldLabel>
                <Select value={field.value ?? null} onValueChange={(v) => field.onChange(v)}>
                  <SelectTrigger id="bk-city" aria-invalid={fieldState.invalid} onBlur={field.onBlur} className={cn(underline, "w-full")}>
                    <SelectValue placeholder="Select your city" />
                  </SelectTrigger>
                  <SelectContent>{CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
                <FieldError className={errorText} errors={[fieldState.error]} />
              </Field>
            )} />
          </div>

          {/* Lead fields (newchanges.md §10): selected concern, area, concern in detail, callback time */}
          <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
            <Controller control={control} name="concern" render={({ field }) => (
              <Field>
                <FieldLabel htmlFor="bk-concern" className={fieldLabel}>Your concern</FieldLabel>
                <Select
                  value={field.value}
                  items={[{ value: "", label: "Not sure yet — guide me" }, ...concerns.map((c) => ({ value: c.id, label: c.label }))]}
                  onValueChange={(v) => {
                    field.onChange(v ?? "");
                    setValue("area", concerns.find((c) => c.id === v)?.areas[0] ?? "", { shouldValidate: false });
                  }}
                >
                  <SelectTrigger id="bk-concern" className={cn(underline, "w-full")}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Not sure yet — guide me</SelectItem>
                    {concerns.map((c) => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
            )} />
            {areas.length > 0 && (
              <Controller control={control} name="area" render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="bk-area" className={fieldLabel}>Area of concern *</FieldLabel>
                  <Select value={field.value || null} onValueChange={(v) => field.onChange(v ?? "")}>
                    <SelectTrigger id="bk-area" aria-invalid={fieldState.invalid} className={cn(underline, "w-full")}><SelectValue placeholder="Choose an area" /></SelectTrigger>
                    <SelectContent>{areas.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
                  </Select>
                  <FieldError className={errorText} errors={[fieldState.error]} />
                </Field>
              )} />
            )}
          </div>

          <Field data-invalid={!!errors.message}>
            <FieldLabel htmlFor="bk-message" className={fieldLabel}>Tell us your concern in detail *</FieldLabel>
            <Textarea id="bk-message" rows={3} placeholder="How long, how it affects you, anything you have tried before" aria-invalid={!!errors.message}
              className={cn(underline, "min-h-[72px] resize-y py-1.5")} {...register("message")} />
            <FieldError className={errorText} errors={[errors.message]} />
          </Field>

          <Controller control={control} name="callbackTime" render={({ field }) => (
            <Field className="max-w-[360px]">
              <FieldLabel htmlFor="bk-callback" className={fieldLabel}>Preferred callback time</FieldLabel>
              <Select value={field.value} items={[{ value: "", label: "Any time" }, ...CALLBACK_TIMES.map((t) => ({ value: t, label: t }))]} onValueChange={(v) => field.onChange(v ?? "")}>
                <SelectTrigger id="bk-callback" className={cn(underline, "w-full")}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any time</SelectItem>
                  {CALLBACK_TIMES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
          )} />

          {([["gender", "Gender *", GENDERS], ["age", "Age range *", AGES]] as const).map(([name, label, options]) => (
            <Controller key={name} control={control} name={name} render={({ field }) => (
              <div className="flex flex-col gap-3">
                <span id={`bk-${name}`} className={fieldLabel}>{label}</span>
                <ToggleGroup aria-labelledby={`bk-${name}`} value={[field.value]} onValueChange={(v) => v[0] && field.onChange(v[0])} className="flex-wrap gap-2.5">
                  {options.map((o) => <ToggleGroupItem key={o} value={o} className={chip}>{o}</ToggleGroupItem>)}
                </ToggleGroup>
              </div>
            )} />
          ))}

          {serverError && <p role="alert" className={errorText}>{serverError}</p>}
          <div>
            <Button type="submit" disabled={isSubmitting} className={cn(pill(), "h-auto")}>
              {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <>Request consultation <ArrowRight className="size-4" strokeWidth={1.5} /></>}
            </Button>
          </div>
        </div>

        <aside className="flex min-w-0 flex-1 flex-col justify-center gap-4 border-t border-stone pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <Quote className="size-[22px] fill-ink" strokeWidth={0} />
          <p className="font-bodoni text-2xl italic leading-tight">Every transformation begins with a conversation.</p>
        </aside>
      </div>
    </form>
  );
}
