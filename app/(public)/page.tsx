import type { Metadata } from "next";
import { ChevronsLeftRight } from "lucide-react";
import CtaBanner from "@/components/v2/CtaBanner";
import { Body, CircleLink, Display, Eyebrow, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design index.html
export const metadata: Metadata = {
  title: { absolute: "Skins by Srishti — At-Home Clinical Aesthetics in Delhi NCR" },
  description: "Non-invasive regenerative aesthetics for skin, hair and body — delivered at home across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.",
};

const PILLARS = ["Science led", "Personalised protocols", "At-home luxury", "Natural results"];
const CATEGORIES = [
  { title: "Face", items: ["Acne", "Pigmentation", "Acne scars", "Anti-ageing"], img: "/images/home-05.jpg", alt: "Close-up of a face with glowing skin", cat: "skin" },
  { title: "Hair", items: ["Hair loss", "Hair growth", "Scalp rejuvenation"], img: "/images/home-04.jpg", alt: "Woman in profile with a long ponytail", cat: "hair" },
  { title: "Body", items: ["Non-invasive fat loss", "Toning", "Sculpting"], img: "/images/home-11.jpg", alt: "Bare shoulder in warm light", cat: "body" },
  { title: "Specialised concerns", items: ["Dark neck", "Underarms", "Pubic area", "Dark back"], img: "/images/home-09.jpg", alt: "Linen curtain beside a window with mountain view", cat: "pigmented" },
];
const SCIENCE_POINTS = ["Regenerative cell science", "Natural bio-actives", "Personalised protocols", "Visible, lasting results"];

export default function HomePage() {
  return (
    <main>
      <PageSchema path="/" />
      {/* Hero */}
      <section className="flex flex-col md:min-h-[720px] md:flex-row md:gap-10 md:pl-[5vw]">
        <div className="order-2 flex flex-col justify-center gap-7 px-[5vw] py-9 md:order-1 md:flex-1 md:px-0 md:py-10">
          <Eyebrow>Regenerative aesthetics</Eyebrow>
          <Display as="h1" className="text-[clamp(32px,9vw,48px)] md:text-[clamp(46px,6.2vw,92px)]">Skin that lives differently</Display>
          <Body className="max-w-[420px]">A non-invasive approach where science, artistry and personalised care come together to reveal your most radiant self.</Body>
          <div><PillLink href="/book-consultation" arrow>Begin your journey</PillLink></div>
          <div className="mt-6 grid max-w-[520px] grid-cols-2 gap-x-9 gap-y-5 border-t border-stone pt-5 sm:grid-cols-4">
            {PILLARS.map((p, i) => (
              <div key={p}>
                <Label className="text-taupe">{STEP_NUMBER(i)}</Label>
                <Label>{p}</Label>
              </div>
            ))}
          </div>
        </div>
        <Photo src="/images/home-02.jpg" alt="Woman with eyes closed, face lifted to warm light" priority imgClassName="object-[50%_20%]"
          className="order-1 min-h-[380px] md:order-2 md:min-h-[640px] md:flex-[1.15] md:rounded-tl-[260px]">
          <div className="absolute right-[5vw] top-[120px] hidden flex-col items-end gap-3 md:flex">
            {["Science", "Artistry", "Wellness", "At-home luxury"].map((t) => <Label key={t} className="text-white">{t}</Label>)}
          </div>
        </Photo>
      </section>

      {/* Personalised treatments */}
      <section className="mt-5 flex flex-col items-center md:flex-row md:gap-12 md:pr-[5vw]">
        <Photo src="/images/home-06.jpg" alt="Draped silk and a white flower on dark stone" className="min-h-[320px] w-full md:min-h-[420px] md:flex-1 md:rounded-r-[220px]" />
        <div className="flex flex-col gap-[22px] px-[5vw] pb-12 pt-8 md:flex-1 md:px-0 md:py-10">
          <Eyebrow>Personalised treatments</Eyebrow>
          <Display className="text-[clamp(34px,4vw,56px)]">Crafted around your unique biology</Display>
          <Body className="max-w-[520px]">From advanced skin rejuvenation to hair restoration and body sculpting — every treatment is designed around your individual needs, lifestyle and goals.</Body>
          <div className="flex items-center gap-3.5">
            <CircleLink href="/treatments" label="Explore all treatments" />
            <Label>Explore<br />all treatments</Label>
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section className="grid grid-cols-1 gap-7 px-[5vw] pb-12 pt-10 min-[481px]:grid-cols-2 min-[481px]:gap-5 md:gap-8 md:pb-[72px] md:pt-14 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <article key={c.title} className="flex flex-col gap-3.5 md:gap-[22px]">
            <Photo src={c.img} alt={c.alt} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[3/4] rounded-t-full" />
            <div className="flex items-start justify-between gap-3 border-t border-stone pt-[18px]">
              <div>
                <Label className="text-taupe">{STEP_NUMBER(i)}</Label>
                <Display as="h3" className="mb-3 mt-1.5 text-lg md:text-[22px]">{c.title}</Display>
                <ul className="font-garamond text-sm leading-relaxed text-bark md:text-base">{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <CircleLink href={`/treatments?cat=${c.cat}`} label={`${c.title} treatments`} />
            </div>
          </article>
        ))}
      </section>

      {/* Science */}
      <section id="science" className="flex flex-col bg-linen md:flex-row">
        <Photo src="/images/home-08.jpg" alt="Glass sphere holding a white flower against a dark ground" className="min-h-[360px] md:min-h-[540px] md:flex-1">
          <div className="absolute bottom-10 left-[5vw] flex flex-col gap-3.5">
            {["Cellular renewal", "Natural bio-actives", "Visible results"].map((t) => <Label key={t} className="max-w-24 text-white">{t}</Label>)}
          </div>
        </Photo>
        <div className="flex flex-col gap-10 px-[5vw] py-10 md:flex-1 md:flex-row md:items-center md:py-16">
          <div className="flex flex-col gap-6">
            <Eyebrow>Our philosophy</Eyebrow>
            <Display className="text-[clamp(34px,4vw,56px)]">Science meets beauty</Display>
            <Body>We combine regenerative science, advanced formulations and personalised protocols to enhance your natural beauty — gracefully and safely.</Body>
            <div><PillLink href="/science" tone="outline" arrow>Explore our science</PillLink></div>
          </div>
          <ul className="flex flex-col gap-6 border-t border-mist pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            {SCIENCE_POINTS.map((t) => <li key={t}><Label className="max-w-32">{t}</Label></li>)}
          </ul>
        </div>
      </section>

      {/* Transformations teaser (static imagery, as in the design) */}
      <section id="transformations" className="flex flex-col gap-7 px-[5vw] py-12 md:flex-row md:items-center md:gap-12 md:py-20">
        <div className="flex flex-col gap-6 md:max-w-[420px] md:flex-1">
          <Eyebrow>Transformations</Eyebrow>
          <Display className="text-[clamp(34px,4vw,56px)]">Real people. Real results.</Display>
          <Body>Natural, healthy and long-lasting transformations designed around your unique biology.</Body>
          <div><PillLink href="/transformations" tone="outline">View transformations</PillLink></div>
        </div>
        <div className="relative grid flex-[1.4] grid-cols-2 gap-0.5">
          {[["/images/home-10.jpg", "Before", "Skin around the eye before treatment"], ["/images/home-07.jpg", "After", "Skin around the eye after treatment"]].map(([src, tag, alt]) => (
            <Photo key={tag} src={src} alt={alt} className="aspect-[4/3.6]">
              <span className={`absolute bottom-3.5 rounded-sm bg-ink px-2.5 py-1.5 font-jost text-[9px] font-medium uppercase tracking-[0.2em] text-ivory ${tag === "Before" ? "left-3.5" : "right-3.5"}`}>{tag}</span>
            </Photo>
          ))}
          <span aria-hidden className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream">
            <ChevronsLeftRight className="size-[18px]" strokeWidth={1.5} />
          </span>
        </div>
      </section>

      {/* Founder */}
      <section className="flex flex-col gap-7 px-[5vw] pb-12 pt-8 md:flex-row md:items-center md:gap-12 md:pb-20 md:pt-0">
        <div className="flex items-end gap-4 md:flex-1 md:gap-6">
          <Photo src="/images/home-12.jpg" alt="Portrait of a woman in warm light beside white flowers" className="aspect-[3/3.5] flex-[1.2] rounded-t-full md:aspect-[3/4.2]" />
          <Photo src="/images/home-03.jpg" alt="Black and white portrait from behind" className="aspect-[3/4] flex-1 rounded-t-full" />
        </div>
        <div className="relative flex flex-col gap-6 md:flex-1">
          <Eyebrow>About the founder</Eyebrow>
          <Display className="text-[clamp(34px,4vw,56px)]">A journey of healing and purpose</Display>
          <Body className="max-w-[520px]">From personal health challenges to a deeper understanding of regenerative wellness — this is a journey of science, self-belief and helping others rediscover their most confident selves.</Body>
          <div><PillLink href="/founder" tone="outline">Know the story</PillLink></div>
          <span aria-hidden className="block w-[120px] -rotate-[8deg] self-end font-script text-[34px] leading-[0.95] md:w-[160px] md:text-5xl">More Than Skin Deep</span>
        </div>
      </section>

      {/* Client experiences section hidden until real, consented testimonials exist (design placeholder) */}

      <CtaBanner
        eyebrow="The Skins experience"
        title="Beauty at home, on your terms"
        copy="Experience world-class non-invasive cosmetology, in the comfort of your home or at our private studio."
        primary={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "/experiences", label: "Explore the experience" }}
        image="/images/home-01.jpg"
        imageAlt="Sunlit arched living room overlooking a lake"
      />
    </main>
  );
}
