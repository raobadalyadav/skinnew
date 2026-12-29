import type { Metadata } from "next";
import { Body, Display, Eyebrow, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design founder.html
export const metadata: Metadata = {
  title: { absolute: "Her Journey — Srishti, Founder | Skins by Srishti" },
  description: "From personal healing to a purpose: the story of Srishti, founder of Skins by Srishti.",
};

const PATH = [
  { img: "/images/founder-19.jpg", alt: "Black and white portrait", title: "The challenges", text: "Navigating PCOD, skin concerns, hair fall and metabolic health issues in my own life." },
  { img: "/images/founder-21.jpg", alt: "Writing notes at a desk", title: "The curiosity", text: "A deep interest in understanding skin science, regenerative aesthetics and holistic wellness." },
  { img: "/images/founder-28.jpg", alt: "Studying at a desk", title: "The learning", text: "Years of training, certifications and hands-on experience in non-invasive cosmetology." },
  { img: "/images/founder-20.jpg", alt: "Srishti today", title: "The purpose", text: "To help others through personalised, science-backed care that enhances their natural confidence." },
];
const VALUES = [
  { img: "/images/founder-26.jpg", alt: "Neck and shoulder in warm light", title: "Individuality", text: "Every person is unique, and so is their treatment journey." },
  { img: "/images/founder-29.jpg", alt: "Dried leaf against a stone wall", title: "Informed care", text: "We combine advanced science with personalised plans." },
  { img: "/images/founder-25.jpg", alt: "Shoulder with glowing skin", title: "Natural-looking results", text: "Enhancing your natural self, never changing who you are." },
];

export default function FounderPage() {
  return (
    <main>
      <PageSchema path="/founder" />
      <Photo src="/images/founder-23.jpg" alt="Srishti seated with chin on hand in a cream blazer, in warm light" priority imgClassName="object-[70%_30%]"
        className="flex min-h-[600px] items-center bg-[#C9A47F]">
        <div className="relative flex max-w-[600px] flex-col gap-6 bg-linear-to-r from-[#EADBC8]/95 via-[#EADBC8]/70 to-transparent px-[5vw] py-20">
          <Eyebrow>Meet Srishti</Eyebrow>
          <Display as="h1" className="text-[clamp(48px,6.4vw,100px)]">The founder</Display>
          <Display as="p" className="text-[22px] normal-case italic">A journey that began with healing — and grew into a purpose.</Display>
          <Body className="max-w-[440px]">What started as a personal journey through health and skin challenges, turned into a deep passion for understanding the science of regenerative aesthetics and helping others feel confident in their own skin.</Body>
          <div><PillLink href="#story" arrow>Our story</PillLink></div>
          <span aria-hidden className="w-40 -rotate-[8deg] font-script text-5xl leading-[0.95]">More Than Skin Deep</span>
        </div>
      </Photo>

      <section id="story" className="flex scroll-mt-28 flex-col gap-10 px-[5vw] py-24 md:flex-row md:items-center md:gap-16 md:py-28">
        <Photo src="/images/founder-27.jpg" alt="Srishti in profile among sunlit leaves" className="aspect-[3/4] rounded-t-full md:flex-1" />
        <div className="flex flex-col gap-6 md:flex-[1.2]">
          <Display className="text-[clamp(32px,3.8vw,54px)]">From personal challenges to a bigger purpose</Display>
          <Body>Like many, I faced a phase in my life where my health felt out of balance — dealing with PCOD, skin concerns, hair fall and several metabolic issues. It was during this time that I realised how deeply our inner health, outer appearance and self-confidence are connected.</Body>
          <Body>This personal experience led me to explore cosmetology, skin science and regenerative wellness — not just for myself, but for everyone who feels unseen in their struggles.</Body>
          <blockquote className="mt-4 border-l border-clay pl-6">
            <p className="font-bodoni text-[clamp(22px,2.2vw,30px)] italic leading-snug">My journey started with healing myself. My purpose is to help others discover confidence in becoming the healthiest version of themselves.</p>
            <footer className="mt-3"><Label className="text-taupe">— Srishti</Label></footer>
          </blockquote>
        </div>
      </section>

      <section className="flex flex-col gap-8 bg-linen px-[5vw] py-20 md:flex-row md:items-center md:gap-14">
        <div className="flex flex-col gap-5 md:flex-1">
          <Eyebrow>Her own transformation</Eyebrow>
          <Body className="max-w-[460px]">Through non-invasive procedures, nutrition and regenerative wellness, Srishti rebuilt her own health — the experience that shapes every protocol today.</Body>
        </div>
        <div className="flex items-end gap-10">
          {[["Before", "86 kg"], ["Today", "49 kg"]].map(([k, v]) => (
            <div key={k}><Label className="text-taupe">{k}</Label><p className="font-bodoni text-[clamp(44px,5vw,72px)] leading-none">{v}</p></div>
          ))}
        </div>
        <PillLink href="/professional-journey">Her professional journey</PillLink>
      </section>

      <section className="flex flex-col gap-12 bg-ink px-[5vw] py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-5">
            <Eyebrow className="text-sand">My journey</Eyebrow>
            <Display className="text-[clamp(34px,4vw,56px)] text-ivory">A path shaped by experience</Display>
          </div>
          <Body className="max-w-[440px] text-smoke">Every challenge taught me something — about the body, the mind and the power of personalised care. This journey continues to inspire me to create a space where science, empathy and aesthetics come together.</Body>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PATH.map((p) => (
            <li key={p.title} className="flex flex-col gap-4">
              <Photo src={p.img} alt={p.alt} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/3]" />
              <Label className="text-sand">{p.title}</Label>
              <Body className="text-[17px] text-smoke">{p.text}</Body>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-12 px-[5vw] py-24 md:py-28">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:gap-14">
          <div className="flex flex-col gap-5 md:flex-1">
            <Eyebrow>Our philosophy</Eyebrow>
            <Display className="text-[clamp(32px,3.8vw,54px)]">Beauty, viewed through a wider lens</Display>
            <Body className="max-w-[520px]">Beauty is not just about how you look — it’s about how you feel, how you function and how confidently you live your life. At Skins by Srishti, we take a holistic and individual approach to every journey.</Body>
          </div>
          <Photo src="/images/founder-24.jpg" alt="Stone with dried botanicals in sunlight" className="aspect-[16/10] md:flex-1" />
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <article key={v.title} className="flex flex-col gap-4">
              <Photo src={v.img} alt={v.alt} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[3/3.2] rounded-t-full" />
              <Label className="text-taupe">{STEP_NUMBER(i)}</Label>
              <Display as="h3" className="text-2xl">{v.title}</Display>
              <Body className="text-[17px]">{v.text}</Body>
            </article>
          ))}
        </div>
      </section>

      <Photo src="/images/founder-22.jpg" alt="Srishti seated on stone by the water beneath an arch" className="flex min-h-[520px] items-center bg-[#C9A47F]">
        <div className="relative flex max-w-[600px] flex-col gap-6 bg-linear-to-r from-[#EADBC8]/95 via-[#EADBC8]/70 to-transparent px-[5vw] py-20">
          <Eyebrow>Your journey can begin too</Eyebrow>
          <Display className="text-[clamp(34px,4.2vw,60px)]">Let’s create a personalised plan for you</Display>
          <Body className="max-w-[440px]">Book a one-on-one consultation to discuss your concerns, understand your goals and explore a treatment plan designed just for you.</Body>
          <div className="flex flex-wrap gap-3.5">
            <PillLink href="/book-consultation" arrow>Book a consultation</PillLink>
            <PillLink href="/professional-journey" tone="outline">Professional journey</PillLink>
          </div>
        </div>
      </Photo>
    </main>
  );
}
