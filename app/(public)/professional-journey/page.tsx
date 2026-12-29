import type { Metadata } from "next";
import { Award, BadgeCheck } from "lucide-react";
import CtaBanner from "@/components/v2/CtaBanner";
import { Body, Display, Eyebrow, Intro, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design professional-journey.html (unknown years/certificates omitted; only verified facts)
export const metadata: Metadata = {
  title: { absolute: "The Professional Journey of Srishti | Skins by Srishti" },
  description: "USA–IAO accredited, certified non-invasive cosmetologist. Mission, vision, milestones and credentials.",
};

const STATS = [["100%", "Non-invasive"], ["16+", "Advanced therapies"], ["1000+", "Transformations"]];
const MILESTONES = [
  { mark: "I", stage: "The beginning", title: "Healing herself first", text: "Living with PCOD — weight gain, persistent acne, hair loss and metabolic concerns — led Srishti to look for answers beyond quick fixes.", img: "/images/founder-19.jpg" },
  { mark: "II", stage: "Study", title: "Learning the science", text: "Self-directed research and professional education in skin science, aesthetic medicine, nutrition and preventive healthcare.", img: "/images/founder-21.jpg" },
  { mark: "III", stage: "Accreditation", title: "USA–IAO accredited cosmetologist", text: "Advanced training and certification in non-invasive cosmetology and regenerative wellness.", img: "/images/founder-28.jpg" },
  { mark: "IV", stage: "Founding", title: "Skins by Srishti is born", text: "A premium, clinic-free cosmetology brand bringing clinic-grade equipment and one consistent practitioner into clients’ homes across Delhi NCR.", img: "/images/founder-20.jpg" },
  { mark: "Today", stage: "Regenerative wellness", title: "Beyond the skin", text: "16+ advanced therapies — from HIFU and laser toning to vegan stem cell IV drips — and more than 1000 transformations.", img: "/images/founder-24.jpg" },
];
const DISCIPLINES = ["Skin science", "Aesthetic medicine", "Nutrition", "Regenerative wellness", "Preventive healthcare"];
const PROTOCOLS = ["Vegan stem cell IV drip", "HIFU lifting", "Carbon laser facial", "Nd:YAG toning", "Anti-ageing protocols", "Non-invasive fat loss"];
const CREDENTIALS = [
  { icon: BadgeCheck, title: "USA–IAO accreditation", text: "Accredited and certified non-invasive cosmetologist." },
  { icon: Award, title: "First in India", text: "The first aesthetics brand in India to introduce Vegan Stem Cell (Placenta) therapy." },
];
const PRESS = ["Forbes", "The Times of India", "The Hindu", "Hindustan Times", "Mid-Day"];

export default function ProfessionalJourneyPage() {
  return (
    <main>
      <PageSchema path="/professional-journey" />
      <section className="flex flex-col md:min-h-[640px] md:flex-row md:gap-10 md:pl-[5vw]">
        <div className="flex flex-col justify-center gap-7 px-[5vw] py-10 md:flex-1 md:px-0">
          <Eyebrow>About · Professional journey</Eyebrow>
          <Display as="h1" className="text-[clamp(42px,5.4vw,84px)]">The professional journey of Srishti</Display>
          <Body className="max-w-[460px]">USA–IAO accredited and certified non-invasive celebrity cosmetologist, and founder of Skins by Srishti — at-home clinical aesthetics for Delhi NCR.</Body>
          <div className="flex flex-wrap gap-3.5">
            <PillLink href="/book-consultation" arrow>Book a consultation</PillLink>
            <PillLink href="/founder" tone="outline">Read her story</PillLink>
          </div>
          <dl className="mt-4 grid max-w-[520px] grid-cols-3 gap-6 border-t border-stone pt-6">
            {STATS.map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse gap-1">
                <dt><Label className="text-taupe">{k}</Label></dt>
                <dd className="font-bodoni text-[clamp(28px,3vw,40px)] leading-none">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Photo src="/images/founder-23.jpg" alt="Srishti, seated, chin resting on her hand in warm light" priority className="min-h-[420px] md:min-h-[600px] md:flex-1 md:rounded-tl-[260px]" />
      </section>

      <section className="flex flex-col gap-12 px-[5vw] py-24 md:flex-row md:gap-16 md:py-28">
        <div className="flex flex-col gap-6 md:flex-[1.3]">
          <Intro eyebrow="Meet Srishti" title="Expertise, precision and care" />
          <Body>Srishti is a cosmetology and aesthetic wellness professional focused on skin health, graceful ageing and confidence through evidence-based treatments. Her clientele includes entrepreneurs, corporate leaders, professionals and celebrities — people who see beauty as part of overall wellness.</Body>
          <Body>Her approach was shaped by her own health journey: years of self-directed research, professional education and advanced training in skin science, aesthetic medicine, nutrition, regenerative wellness and preventive healthcare.</Body>
        </div>
        <blockquote className="flex flex-col justify-center gap-4 border-l border-clay pl-8 md:flex-1">
          <p className="font-bodoni text-[clamp(22px,2.4vw,32px)] italic leading-snug">“Because timeless beauty is not created by chance — it is cultivated through expertise, precision, and care.”</p>
          <footer><Label className="text-taupe">— Srishti, Founder</Label></footer>
        </blockquote>
      </section>

      <section className="grid gap-0.5 bg-char md:grid-cols-2">
        {[
          ["Our mission", "Empowering true transformation", "To help every client build lasting confidence, optimal wellness and timeless beauty through science-backed aesthetic, regenerative and holistic health solutions — addressing what lies beneath, not only the visible signs of ageing."],
          ["Our vision", "Redefining modern aesthetics", "To become one of India’s most trusted destinations for aesthetic, regenerative and wellness solutions — including a vegan stem cell therapy derived from orchid flowers and apple."],
        ].map(([k, t, d]) => (
          <article key={k} className="flex flex-col gap-5 bg-ink px-[5vw] py-20 md:px-14">
            <Eyebrow className="text-sand">{k}</Eyebrow>
            <Display className="text-[clamp(30px,3.2vw,44px)] text-ivory">{t}</Display>
            <Body className="text-smoke">{d}</Body>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-14 px-[5vw] py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Intro eyebrow="Milestones" title="From healing herself to helping others" className="max-w-[640px]" />
          <Body className="max-w-[380px]">Every step built on the last — personal experience, then study, then a practice built around clients’ lives.</Body>
        </div>
        <ol>
          {MILESTONES.map((m, i) => (
            <li key={m.title} className="grid grid-cols-[64px_1fr] gap-x-6 border-t border-stone py-10 md:grid-cols-[140px_1fr_200px] md:gap-x-10">
              <p className="font-bodoni text-[28px] leading-none text-clay">{m.mark}</p>
              <div className="flex flex-col gap-2.5">
                <Label className="text-taupe">{STEP_NUMBER(i)} · {m.stage}</Label>
                <Display as="h3" className="text-[26px]">{m.title}</Display>
                <Body className="max-w-[560px] text-[17px]">{m.text}</Body>
              </div>
              <Photo src={m.img} sizes="200px" className="col-start-2 mt-5 h-[120px] w-40 md:col-start-auto md:mt-0" />
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-12 bg-linen px-[5vw] py-24 md:flex-row md:gap-16">
        <div className="flex flex-col gap-8 md:flex-[1.4]">
          <Intro eyebrow="Areas of expertise" title="Five disciplines, one approach">
            <Body>Beauty treated as a whole-body outcome — which is why her training goes beyond the skin.</Body>
          </Intro>
          <ul>
            {DISCIPLINES.map((d, i) => (
              <li key={d} className="flex items-center justify-between border-t border-mist py-5 last:border-b">
                <Display as="h3" className="text-2xl">{d}</Display>
                <Label className="text-taupe">{STEP_NUMBER(i)}</Label>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5 self-start bg-ink p-10 md:flex-1">
          <Label className="text-sand">Signature protocols</Label>
          <ul className="flex flex-col gap-3">
            {PROTOCOLS.map((p) => <li key={p} className="font-bodoni text-xl uppercase text-ivory">{p}</li>)}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-12 px-[5vw] py-24 md:py-28">
        <Intro eyebrow="Credentials" title="Accredited. Certified. Continually learning." className="max-w-[640px]" />
        <div className="grid gap-5 sm:grid-cols-2 lg:max-w-[880px]">
          {CREDENTIALS.map(({ icon: Icon, title, text }, i) => (
            <article key={title} className={`flex min-h-[230px] flex-col gap-4 border px-7 py-8 ${i === 0 ? "border-ink" : "border-stone"}`}>
              <Icon className="size-[30px]" strokeWidth={1.2} />
              <Display as="h3" className="text-[22px]">{title}</Display>
              <Body className="text-[17px]">{text}</Body>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-y border-stone px-[5vw] py-10">
        <Label className="text-taupe">As featured in</Label>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-4">
          {PRESS.map((p) => <span key={p} className="font-bodoni text-xl text-ink">{p}</span>)}
        </div>
        <PillLink href="/magazines" tone="outline">View press</PillLink>
      </section>

      <CtaBanner eyebrow="Your journey can begin too" title="Begin your own transformation"
        copy="Clinic-grade, non-invasive care at home across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad."
        primary={{ href: "/book-consultation", label: "Book a consultation" }} secondary={{ href: "https://wa.me/919773579126", label: "WhatsApp us" }}
        image="/images/founder-22.jpg" imageAlt="Srishti seated in white beneath stone arches by a lake" />
    </main>
  );
}
