"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { contactSchema, CONTACT_TOPICS, type ContactInput, type ContactValues } from "@/lib/v2/schemas";
import { cn } from "@/lib/utils";
import { fieldLabel, underline } from "./BookingForm";
import { Display, PillLink, pill } from "./ui";

const errorText = "font-garamond text-[15px] text-[#C62828]";
const chip = "h-auto rounded-full border border-silt bg-transparent px-4 py-2.5 font-jost text-[10px] font-medium uppercase tracking-[0.16em] text-ink hover:bg-transparent hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-ivory";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const { control, register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: "A treatment", name: "", phone: "", email: "", city: "", message: "" },
  });

  const onSubmit = async (v: ContactValues) => {
    setServerError("");
    const payload = {
      name: v.name,
      phone: `+91 ${v.phone}`,
      email: v.email,
      serviceOfInterest: `Contact — ${v.topic}`,
      message: [v.message, v.city && `City: ${v.city}`].filter(Boolean).join("\n\n"),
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
      <div role="status" className="flex flex-col items-start gap-5 bg-linen p-12">
        <span className="flex size-12 items-center justify-center rounded-full border border-ink"><Check className="size-[18px]" strokeWidth={1.5} /></span>
        <Display as="h3" className="text-3xl">Thank you — message received</Display>
        <p className="font-garamond text-lg text-bark">We’ve received your message and will reply shortly. Ready to go further?</p>
        <div className="flex flex-wrap gap-3">
          <PillLink href="/v2/book-consultation">Book a consultation</PillLink>
          <button type="button" onClick={() => { reset(); setSent(false); }} className={pill({ tone: "outline" })}>Send another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-7">
      <Controller control={control} name="topic" render={({ field }) => (
        <fieldset className="flex flex-col gap-3">
          <legend className={cn(fieldLabel, "mb-3")}>I’m asking about</legend>
          <ToggleGroup aria-label="Topic" value={[field.value]} onValueChange={(v) => v[0] && field.onChange(v[0])} className="flex-wrap gap-2">
            {CONTACT_TOPICS.map((t) => <ToggleGroupItem key={t} value={t} className={chip}>{t}</ToggleGroupItem>)}
          </ToggleGroup>
        </fieldset>
      )} />

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {([
          ["name", "Full name *", "text", "Your full name", "name"],
          ["phone", "Phone / WhatsApp *", "tel", "10-digit mobile number", "tel-national"],
          ["email", "Email", "email", "you@email.com", "email"],
          ["city", "City", "text", "Your city", "address-level2"],
        ] as const).map(([name, label, type, placeholder, autoComplete]) => (
          <Field key={name} data-invalid={!!errors[name]}>
            <FieldLabel htmlFor={`ct-${name}`} className={fieldLabel}>{label}</FieldLabel>
            <Input id={`ct-${name}`} type={type} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!errors[name]} className={underline} {...register(name)} />
            <FieldError className={errorText} errors={[errors[name]]} />
          </Field>
        ))}
      </div>

      <Field data-invalid={!!errors.message}>
        <FieldLabel htmlFor="ct-message" className={fieldLabel}>Your message</FieldLabel>
        <Textarea id="ct-message" rows={3} placeholder="Tell us a little about your concern" className={cn(underline, "min-h-[72px] resize-y py-1.5")} {...register("message")} />
        <FieldError className={errorText} errors={[errors.message]} />
      </Field>

      {serverError && <p role="alert" className={errorText}>{serverError}</p>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[340px] font-garamond text-[15px] text-taupe">Your details stay private and are used only to reply to you.</p>
        <Button type="submit" disabled={isSubmitting} className={cn(pill(), "h-auto")}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <>Send message <ArrowRight className="size-4" strokeWidth={1.5} /></>}
        </Button>
      </div>
    </form>
  );
}
