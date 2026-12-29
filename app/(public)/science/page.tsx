import type { Metadata } from "next";
import CtaBanner from "@/components/v2/CtaBanner";
import Faq from "@/components/v2/Faq";
import { Body, Display, Eyebrow, Intro, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design science.html (technology cards filled from the client's SEO brief)
export const metadata: Metadata = {
  title: { absolute: "Our Science | Skins by Srishti" },
  description: "Regenerative cell science, natural bio-actives and personalised non-invasive protocols.",
};

const PILLARS = [
  { img: "/images/home-05.jpg", alt: "Close-up of glowing facial skin", title: "Regenerative cell science", text: "We focus on signalling the skin’s own repair cycle — supporting collagen, barrier strength and healthy cell turnover rather than masking concerns on the surface." },
  { img: "/images/founder-29.jpg", alt: "A dried leaf in soft window light", title: "Natural bio-actives", text: "Advanced formulations built on ingredients the skin recognises, selected for compatibility with your skin type, sensitivity and climate." },
  { img: "/images/founder-24.jpg", alt: "A pale stone with a flowering branch", title: "Personalised protocols", text: "No two plans are the same. Frequency, intensity and home-care are set after your assessment and adjusted as your skin responds." },
];
const METHOD = [
  ["Assess", "An in-depth consultation and skin analysis — concerns, lifestyle, history and goals."],
  ["Prepare", "We strengthen the skin barrier first, so it is ready to respond to active treatment."],
  ["Regenerate", "Targeted, non-invasive sessions at home or in our private studio, tracked visit by visit."],
  ["Sustain", "A maintenance and home-care routine so your results keep holding long after the program."],
];
const PROMISES = ["No surgery, no general anaesthesia", "Comfortable sessions that fit around your day", "Protocols adjusted as your skin responds", "Clear guidance on process, timeline and costs"];
const TECH = [
  { group: "Body", name: "HIFU", text: "High-intensity focused ultrasound for non-invasive toning, sculpting and fat loss — no incisions.", used: "Fat loss program" },
  { group: "Skin", name: "Carbon Laser", text: "A liquid carbon layer followed by controlled laser energy — for excess oil, congestion, visible pores, dullness and superficial texture.", used: "Acne, pigmentation" },
  { group: "Hair", name: "GFC", text: "Growth Factor Concentrate, prepared from your own blood, used within selected scalp-regeneration protocols.", used: "Hair loss, hair growth" },
  { group: "Wellness", name: "Plant-based IV", text: "A vegan, plant-derived wellness IV protocol given after screening — distinct from medical stem-cell therapy.", used: "Reversal program" },
];
const FAQS = [
  { question: "Is non-invasive treatment actually effective?", answer: "Yes — when the protocol is matched to the person. We pair the right modality with the right frequency and home-care, then track progress at every visit so the plan evolves with your skin." },
  { question: "Is it safe for Indian skin tones?", answer: "Every protocol is calibrated for your skin type and tone after assessment. Indian skin can be more prone to post-inflammatory pigmentation, so laser settings, treatment intervals, sun protection and aftercare are chosen with particular care." },
  { question: "How many sessions will I need?", answer: "It depends on the concern and how your skin responds. Many programs are offered as 6, 8 or 10-session courses; your exact plan is shared, with costs, after your consultation." },
  { question: "When will I start to see results?", answer: "Results develop progressively over a treatment course rather than immediately, and timelines differ by treatment and concern. We photograph progress under consistent lighting so you can see it too." },
  { question: "Can treatments really be done at home?", answer: "Yes. Our specialist brings the treatment to you with the same professional equipment and protocols used in a clinic setting — you choose what suits your routine." },
];

export default function SciencePage() {
  return (
    <main>
      <PageSchema path="/science" />
      <section className="flex flex-col bg-ink md:flex-row">
        <div className="flex flex-col justify-center gap-7 px-[5vw] py-16 md:flex-1 md:py-24">
          <Eyebrow className="text-sand">Our science</Eyebrow>
          <Display as="h1" className="text-[clamp(42px,5.4vw,84px)] text-ivory">The science of skin that renews itself</Display>
          <Body className="max-w-[460px] text-smoke">Your skin already knows how to heal. Our work is to wake that ability up — with regenerative science, natural bio-actives and protocols written for one person: you.</Body>
          <div><PillLink href="#approach" tone="light" arrow>See how it works</PillLink></div>
          <div className="mt-4 grid max-w-[520px] grid-cols-3 gap-6 border-t border-char pt-5">
            {["Cellular renewal", "Natural bio-actives", "Non-invasive by design"].map((t, i) => (
              <div key={t}><Label className="text-dust">{STEP_NUMBER(i)}</Label><Label className="text-ivory">{t}</Label></div>
            ))}
          </div>
        </div>
        <Photo src="/images/home-08.jpg" alt="Glass sphere holding a white flower against a dark ground" priority className="min-h-[420px] md:min-h-[640px] md:flex-1" />
      </section>

      <section className="flex flex-wrap items-end justify-between gap-10 px-[5vw] pb-20 pt-24 md:pt-28">
        <div className="flex max-w-[760px] flex-col gap-5">
          <Eyebrow>Our philosophy</Eyebrow>
          <Display className="text-[clamp(32px,3.8vw,54px)]">We don’t change your face. We help your skin function at its best.</Display>
        </div>
        <Body className="max-w-[420px]">Every protocol starts from biology, not trends. We read what your skin, hair and body are telling us, and respond with the gentlest intervention that will genuinely work.</Body>
      </section>

      <section id="approach" className="grid scroll-mt-28 gap-10 px-[5vw] pb-28 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <article key={p.title} className="flex flex-col gap-5">
            <Photo src={p.img} alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[3/3.4] rounded-t-full" />
            <Label className="text-taupe">Pillar {STEP_NUMBER(i)}</Label>
            <Display as="h3" className="text-[26px]">{p.title}</Display>
            <Body className="text-[17px]">{p.text}</Body>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-14 bg-linen px-[5vw] py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Intro eyebrow="The method" title="Four stages to lasting results" className="max-w-[640px]" />
          <Body className="max-w-[400px]">Results that last come from a sequence, not a single session. Here is how every Skins protocol unfolds.</Body>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD.map(([title, text], i) => (
            <li key={title} className="flex flex-col gap-3.5 border-t border-ink pt-6">
              <span className="font-bodoni text-[44px] leading-none text-clay">{STEP_NUMBER(i)}</span>
              <Display as="h3" className="text-2xl">{title}</Display>
              <Body className="text-[17px]">{text}</Body>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-10 py-24 md:flex-row md:items-center md:gap-14 md:py-28 md:pr-[5vw]">
        <Photo src="/images/home-06.jpg" alt="Draped silk and a white flower on dark stone" className="min-h-[380px] md:min-h-[520px] md:flex-1 md:rounded-r-[260px]" />
        <div className="flex flex-col gap-6 px-[5vw] md:flex-1 md:pr-0">
          <Intro eyebrow="Non-invasive by design" title="Gentle on you. Serious about results.">
            <Body>Every treatment we offer is non-surgical. That means you keep your routine, your natural expression and your peace of mind.</Body>
          </Intro>
          <ul>
            {PROMISES.map((t, i) => (
              <li key={t} className="flex gap-5 border-t border-stone py-4 last:border-b">
                <span className="w-8 font-bodoni text-xl text-clay">{STEP_NUMBER(i)}</span>
                <Body className="text-[17px]">{t}</Body>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-14 bg-ink px-[5vw] py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-5">
            <Eyebrow className="text-sand">Technologies & modalities</Eyebrow>
            <Display className="text-[clamp(34px,4vw,56px)] text-ivory">The tools behind the transformation</Display>
          </div>
          <PillLink href="/treatments" tone="light" arrow>Browse treatments</PillLink>
        </div>
        <div className="grid gap-0.5 bg-char sm:grid-cols-2 lg:grid-cols-4">
          {TECH.map((t) => (
            <article key={t.name} className="flex min-h-[280px] flex-col gap-4 bg-ink px-7 py-8">
              <Label className="text-dust">{t.group}</Label>
              <Display as="h3" className="text-[28px] text-ivory">{t.name}</Display>
              <Body className="text-[17px] text-smoke">{t.text}</Body>
              <Label className="mt-auto text-sand">Used in · {t.used}</Label>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-14 px-[5vw] py-24 md:flex-row md:py-28">
        <Intro eyebrow="Questions about the science" title="What people ask us first" className="md:max-w-[420px] md:flex-1">
          <Body>Still curious? Bring every question to your consultation — that’s what it’s for.</Body>
          <div><PillLink href="/contact" tone="outline">Ask us directly</PillLink></div>
        </Intro>
        <Faq items={FAQS} className="md:flex-[2]" />
      </section>

      <CtaBanner eyebrow="Begin with understanding" title="Let science read your skin first"
        copy="A personalised consultation is where every protocol begins — online, at home or at our private studio."
        primary={{ href: "/book-consultation", label: "Book a consultation" }} secondary={{ href: "/transformations", label: "See results" }}
        image="/images/home-01.jpg" imageAlt="Sunlit arched living room overlooking a lake" />
    </main>
  );
}
