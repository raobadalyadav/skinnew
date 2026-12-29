import type { Metadata } from "next";
import CtaBanner from "@/components/v2/CtaBanner";
import { Body, Display, Eyebrow, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design experiences.html. Testimonial carousel, quotes and video stories are
// hidden until real, consented testimonials exist (they were design placeholders).
export const metadata: Metadata = {
  title: { absolute: "Client Experiences | Skins by Srishti" },
  description: "What the Skins by Srishti experience looks like, from consultation to aftercare.",
};

const STEPS = [
  ["Consultation", "Online, at home or in studio — we listen first."],
  ["Your personalised plan", "A clear protocol with sessions, timeline and costs upfront."],
  ["Sessions, your way", "At-home luxury or our private studio — same care, same standards."],
  ["Aftercare & follow-up", "Progress check-ins and a home routine to keep results lasting."],
];

export default function ExperiencesPage() {
  return (
    <main>
      <PageSchema path="/experiences" />
      <section className="flex flex-col gap-14 px-[5vw] pb-24 pt-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-7 md:flex-1">
          <Eyebrow>Client experiences</Eyebrow>
          <Display as="h1" className="text-[clamp(44px,5.6vw,84px)]">Trusted by remarkable individuals</Display>
          <Body className="max-w-[460px]">Client stories are shared here only with consent, in their own words. Until then, this is what the Skins experience looks like, start to finish.</Body>
          <div className="flex flex-wrap gap-3.5">
            <PillLink href="#experience">The experience</PillLink>
            <PillLink href="/book-consultation" tone="outline">Book a consultation</PillLink>
          </div>
        </div>
        <div className="flex items-end gap-6 md:flex-[1.1]">
          <Photo src="/images/home-04.jpg" alt="A woman in profile with a long ponytail in warm light" priority className="aspect-[3/4.2] flex-[1.4] rounded-t-full" />
          <div className="flex flex-1 flex-col gap-5">
            <span aria-hidden className="-rotate-[8deg] font-script text-[clamp(32px,3.4vw,48px)] leading-[0.95]">Real stories, real confidence</span>
            <Photo src="/images/home-00.jpg" alt="Potted plant casting shadows in window light" className="aspect-[3/4] rounded-t-full" />
          </div>
        </div>
      </section>

      <section id="experience" className="flex scroll-mt-28 flex-col gap-10 pb-24 md:flex-row md:items-center md:gap-14 md:pb-28 md:pr-[5vw]">
        <Photo src="/images/book-18.jpg" alt="A soft linen sofa in a calm, warm room" className="min-h-[400px] md:min-h-[600px] md:flex-1 md:rounded-r-[280px]" />
        <div className="flex flex-col gap-6 px-[5vw] md:flex-1 md:pr-0">
          <Eyebrow>What to expect</Eyebrow>
          <Display className="text-[clamp(34px,4vw,56px)]">The Skins experience, start to finish</Display>
          <ol className="mt-2">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex gap-5 border-t border-stone py-5 last:border-b">
                <span className="w-11 flex-none font-bodoni text-[28px] leading-none text-clay">{STEP_NUMBER(i)}</span>
                <div><Label className="text-[11px]">{t}</Label><Body className="text-[17px]">{d}</Body></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-[5vw] mb-28 flex flex-wrap items-center justify-between gap-6 border border-stone p-10 md:p-12">
        <div className="flex flex-col gap-3">
          <Eyebrow>Already a client?</Eyebrow>
          <Display className="text-[clamp(28px,3vw,40px)]">Share your experience</Display>
          <Body>Your words help someone else take their first step.</Body>
        </div>
        <PillLink href="mailto:info@skinsbysrishti.com?subject=My%20Skins%20by%20Srishti%20experience" tone="outline" arrow>Share your story</PillLink>
      </section>

      <CtaBanner eyebrow="Your story begins here" title="Beauty at home, on your terms"
        copy="World-class non-invasive cosmetology, in the comfort of your home or at our private studio."
        primary={{ href: "/book-consultation", label: "Book a consultation" }} secondary={{ href: "/transformations", label: "View transformations" }}
        image="/images/home-01.jpg" imageAlt="Sunlit arched living room overlooking a lake" />
    </main>
  );
}
