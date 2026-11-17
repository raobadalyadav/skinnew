import { z } from "zod";

// Server-side validation: client checks can be bypassed by posting here directly. Rules are
// lenient enough for every lead form (v1 booking, popup, v2 booking/contact).
const text = (max: number) => z.string().trim().max(max).optional().default("");
export const consultationSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(100),
    phone: z.string().trim().max(30).refine((v) => { const d = v.replace(/\D/g, "").length; return d >= 7 && d <= 15; }, "Please enter a valid phone number."),
    email: z.union([z.literal(""), z.email("Please enter a valid email address.")]).optional().default(""),
    serviceOfInterest: z.string().trim().min(1).max(200),
    message: text(3000),
    serviceId: z.string().regex(/^[a-f\d]{24}$/i).optional().catch(undefined),
    serviceName: text(200),
    serviceSlug: text(200),
    serviceCategory: text(100),
    variantName: text(200),
    variantArea: text(200),
    variantSessions: z.coerce.number().int().min(0).max(1000).nullable().optional().catch(null),
    variantPrice: z.coerce.number().min(0).max(100_000_000).nullable().optional().catch(null),
    isCustomPricing: z.coerce.boolean().optional().default(false),
    concern: text(200),
    areaOfConcern: text(200),
    callbackTime: text(100),
    pay: z.enum(["consultation", "package"]).optional().catch(undefined),
  })
  .refine((v) => !v.concern || v.message.length > 0, { path: ["message"], message: "Please tell us about your concern." });

export const FIELD_MESSAGES: Record<string, string> = {
  name: "Please enter your name.",
  phone: "Please enter a valid phone number.",
  email: "Please enter a valid email address.",
  message: "Please tell us about your concern.",
};
