import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CONSULTATION_FEE_INR } from "@/lib/site-flags";

const EXPERT_STEPS = [
  "Understand your skin, hair, and wellness goals.",
  "Review your concerns and individual requirements.",
  "Assess your suitability for relevant aesthetic and wellness solutions.",
  "Recommend a personalised care approach based on your needs.",
  "Guide you through the next steps of your wellness journey.",
];

export default function ConsultationFee() {
  return (
    <section className="relative w-full bg-background px-6 md:px-16 py-16 md:py-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[900px] h-[300px] bg-[radial-gradient(ellipse,rgba(120,60,20,0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto rounded-[2rem] border border-border/40 bg-muted/20 px-8 md:px-14 py-12 md:py-16 flex flex-col lg:flex-row gap-12 lg:gap-16 lg:items-start lg:justify-between">
        <div className="flex flex-col gap-6 max-w-2xl">
          <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
            Personal Consultation
          </span>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-foreground">
            Begin With a Personal Consultation.
          </h2>

          <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
            Every individual&apos;s skin and wellness journey is unique. Your consultation is the first step
            towards understanding your concerns, goals, and expectations.
          </p>

          <div className="flex flex-col gap-4">
            <p className="text-sm md:text-base leading-relaxed text-foreground">
              During your personalised consultation, our expert will:
            </p>
            <ul className="flex flex-col gap-3">
              {EXPERT_STEPS.map((step) => (
                <li key={step} className="flex items-start gap-3 text-sm md:text-base text-muted-foreground">
                  <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 items-start lg:items-end shrink-0 lg:mt-2">
          <div className="flex flex-col items-start lg:items-end">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Consultation Fee
            </span>
            <span className="font-serif text-5xl md:text-6xl text-foreground leading-none mt-2">
              &#8377;{CONSULTATION_FEE_INR.toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] px-8 md:px-10 py-4 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(var(--primary),0.3)]"
          >
            Book Your Consultation
          </Link>

          <p className="text-[11px] md:text-xs leading-relaxed text-muted-foreground lg:text-right max-w-xs">
            A consultation fee of &#8377;{CONSULTATION_FEE_INR.toLocaleString("en-IN")} is required to reserve
            your appointment.
          </p>
        </div>
      </div>
    </section>
  );
}
