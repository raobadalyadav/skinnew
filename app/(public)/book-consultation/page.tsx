import type { Metadata } from "next";
import { Check, ClipboardList, FlaskConical, MessageSquare, ShieldCheck, UserRound } from "lucide-react";
import { CONCERNS } from "@/lib/concerns";
import { V2_CONCERNS } from "@/lib/v2/concern-meta";
import BookingForm, { type ConcernOption } from "@/components/v2/BookingForm";
import { Body, CircleLink, Display, Eyebrow, Label, Photo, PillLink } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design book-consultation.html
export const metadata: Metadata = {
  title: { absolute: "Book a Consultation | Skins by Srishti" },
  description: "Book a personalised consultation — online or at home across Delhi NCR.",
};

const ORDER = Object.keys(V2_CONCERNS);
const OPTIONS: ConcernOption[] = Object.values(CONCERNS).flat()
  .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
  .map((c) => ({ id: c.id, title: c.title, label: V2_CONCERNS[c.id]?.name ?? c.title, areas: c.areas ?? [] }));

const HERO_POINTS = [[UserRound, "Personalised assessment"], [FlaskConical, "Science-backed recommendations"], [ShieldCheck, "Discreet & confidential"]] as const;
const AFTER = [
  { icon: ClipboardList, title: "We confirm", text: "Our team will get in touch to confirm your slot." },
  { icon: MessageSquare, title: "Expert consultation", text: "A detailed discussion with our specialist to understand your concerns and goals." },
  { icon: FlaskConical, title: "Personalised plan", text: "Receive a curated, science-backed treatment plan designed for you — with complete guidance and transparency." },
];
const WHY = [
  ["Expert guidance", "One-on-one with our specialist"],
  ["Personalised assessment", "Based on your unique biology"],
  ["Non-invasive solutions", "Safe, effective and advanced"],
  ["Complete transparency", "Clear guidance on process, timeline and costs"],
];
const MODES = [
  { title: "Online consultation", sub: "From the comfort of your home", img: "/images/book-15.jpg", alt: "Laptop on a marble table in warm light", points: ["Video consultation with your specialist", "Detailed discussion of your concerns", "Personalised treatment recommendations"] },
  { title: "At-home consultation", sub: "For a more private experience", img: "/images/book-18.jpg", alt: "Sofa and curtains in a private living room", points: ["Specialist visits your home", "Personalised assessment in your space", "Discreet and luxurious experience"] },
];

export default async function BookConsultationPage({ searchParams }: { searchParams: Promise<{ concern?: string; area?: string }> }) {
  const { concern = "", area = "" } = await searchParams;
  const initialConcern = OPTIONS.some((o) => o.id === concern) ? concern : "";

  return (
    <main id="top">
      <PageSchema path="/book-consultation" />
      <Photo src="/images/home-02.jpg" alt="Woman with face lifted in dappled light" priority imgClassName="object-[70%_25%]" className="min-h-[520px] bg-[#C9A47F]">
        <div className="relative flex max-w-[620px] flex-col gap-6 bg-linear-to-r from-[#E2CDB4]/95 via-[#E2CDB4]/75 to-transparent px-[5vw] py-16 md:py-24">
          <Eyebrow>Your journey begins here</Eyebrow>
          <Display as="h1" className="text-[clamp(40px,5.4vw,80px)]">Book your consultation</Display>
          <Body className="max-w-[460px]">A personalised consultation to understand your concerns, evaluate your unique biology, and design the most suitable non-invasive treatment plan for you.</Body>
          <ul className="flex flex-col gap-3.5">
            {HERO_POINTS.map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3.5"><Icon className="size-5" strokeWidth={1.3} /><Label>{t}</Label></li>
            ))}
          </ul>
        </div>
      </Photo>

      <section className="flex flex-col bg-cream lg:flex-row">
        <Photo src="/images/book-14.jpg" alt="Face with glowing skin beside white petals" className="min-h-[360px] lg:min-h-[560px] lg:max-w-[520px] lg:flex-1 lg:rounded-tl-[260px]">
          <p className="absolute bottom-14 left-9 max-w-[180px] font-bodoni text-[15px] uppercase leading-normal text-ivory">A personalised approach, because you are unique.</p>
        </Photo>
        <BookingForm concerns={OPTIONS} initialConcern={initialConcern} initialArea={area} />
      </section>

      <section className="flex flex-col gap-9 bg-[#D8CAB8] px-[5vw] py-20 lg:flex-row lg:items-center lg:gap-14">
        <Display className="max-w-[360px] text-[clamp(30px,3.4vw,46px)] lg:flex-1">What happens after you book?</Display>
        <div className="grid gap-8 sm:grid-cols-3 lg:flex-[3]">
          {AFTER.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-3 border-l border-[#8A7D70] pl-6">
              <Icon className="size-7" strokeWidth={1.2} />
              <Label>{title}</Label>
              <Body className="text-base">{text}</Body>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col md:flex-row">
        <div className="flex flex-col gap-8 px-[5vw] py-20 md:flex-1 md:py-24">
          <div className="flex flex-col gap-5">
            <Eyebrow>Why book with us</Eyebrow>
            <Display className="text-[clamp(32px,3.6vw,50px)]">A consultation designed around you</Display>
          </div>
          <ul>
            {WHY.map(([t, d]) => (
              <li key={t} className="flex items-start gap-4 border-t border-stone py-[18px]">
                <Check className="mt-1 size-4 flex-none" strokeWidth={1.5} />
                <div><Label>{t}</Label><Body className="text-[17px]">{d}</Body></div>
              </li>
            ))}
          </ul>
        </div>
        <Photo src="/images/book-17.jpg" alt="Black and white study of a shoulder in soft light" className="min-h-[420px] md:flex-1">
          <div className="absolute bottom-10 right-[5vw] flex flex-col items-end gap-3">
            {["Science", "Artistry", "Wellness", "You"].map((t) => <Label key={t} className="text-white">{t}</Label>)}
          </div>
        </Photo>
      </section>

      <section className="flex flex-col gap-12 px-[5vw] py-20 md:py-24">
        <div className="flex flex-col gap-5">
          <Eyebrow>Consultation modes</Eyebrow>
          <Display className="text-[clamp(32px,3.6vw,50px)]">Choose what works best for you</Display>
          <Body className="max-w-[520px]">Experience the same personalised care, whether online or in the comfort of your home.</Body>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {MODES.map((m) => (
            <article key={m.title} className="flex flex-col gap-6">
              <Photo src={m.img} alt={m.alt} className="aspect-[16/10]" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Display as="h3" className="text-[26px]">{m.title}</Display>
                  <Body className="text-base text-taupe">{m.sub}</Body>
                </div>
                <CircleLink href="#top" label={`Choose ${m.title.toLowerCase()}`} />
              </div>
              <ul className="flex flex-col gap-2 border-t border-stone pt-4">
                {m.points.map((p) => <li key={p} className="flex gap-2.5 font-garamond text-[17px] text-bark"><Check className="mt-1 size-4 flex-none" strokeWidth={1.5} />{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <Photo src="/images/book-16.jpg" alt="Stone arch with an olive tree, lake and mountains" className="flex min-h-[420px] items-center px-[5vw] py-20">
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-cream/90 via-cream/60 to-transparent" />
        <div className="relative flex max-w-[460px] flex-col gap-5">
          <Eyebrow>Your transformation awaits</Eyebrow>
          <Display className="text-[clamp(34px,4vw,56px)]">Ready to begin?</Display>
          <Body>Let’s design your personalised journey to radiant, healthier skin.</Body>
          <div><PillLink href="#top" tone="outline" arrow>Book your consultation</PillLink></div>
        </div>
      </Photo>
    </main>
  );
}
