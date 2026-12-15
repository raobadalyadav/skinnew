import { z } from "zod";
import { findConcern } from "@/lib/concerns";

// Form validation for v2 (client-side; the shared /api/consultation and /api/newsletter
// routes keep their own checks). Field rules follow newchanges.md §10.

export const CITIES = ["Delhi", "Noida", "Gurgaon", "Ghaziabad", "Faridabad", "Other / online"] as const;
export const GENDERS = ["Female", "Male", "Prefer not to say"] as const;
export const AGES = ["18–25", "26–35", "36–45", "45+"] as const;
export const CALLBACK_TIMES = ["Morning (9am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 8pm)"] as const;
export const CONTACT_TOPICS = ["A treatment", "Home visit", "Consultation", "Pricing", "Something else"] as const;

const name = z.string().trim().min(2, "Please enter your full name").max(80, "That name looks too long");
// Indian mobile: 10 digits starting 6–9 (spaces, dashes and a leading 0/+91 are tolerated)
const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"));
const optionalEmail = z.union([z.literal(""), z.email("Enter a valid email address")]);

export const bookingSchema = z
  .object({
    name,
    phone,
    email: optionalEmail,
    city: z.enum(CITIES, { error: "Please choose your city" }),
    concern: z.string(),                      // "" = not sure yet
    area: z.string(),
    message: z.string().trim().min(10, "Tell us a little more about your concern (10+ characters)").max(2000),
    callbackTime: z.union([z.literal(""), z.enum(CALLBACK_TIMES)]),
    gender: z.enum(GENDERS),
    age: z.enum(AGES),
  })
  .superRefine((v, ctx) => {
    const areas = findConcern(v.concern)?.areas;
    if (areas && !areas.includes(v.area)) ctx.addIssue({ code: "custom", path: ["area"], message: "Please choose an area of concern" });
  });
export type BookingInput = z.input<typeof bookingSchema>;
export type BookingValues = z.output<typeof bookingSchema>;

export const contactSchema = z.object({
  topic: z.enum(CONTACT_TOPICS),
  name,
  phone,
  email: optionalEmail,
  city: z.string().trim().max(60),
  message: z.string().trim().max(2000),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

export const newsletterSchema = z.object({ email: z.email("Enter a valid email address") });
export type NewsletterValues = z.infer<typeof newsletterSchema>;
