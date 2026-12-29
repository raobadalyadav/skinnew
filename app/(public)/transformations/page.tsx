import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronsLeftRight } from "lucide-react";
import dbConnect from "@/lib/db";
import Transformation from "@/models/Transformation";
import CompareSlider from "@/components/v2/CompareSlider";
import CtaBanner from "@/components/v2/CtaBanner";
import { Body, Display, Eyebrow, Intro, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design transformations.html — real before/after entries from the DB only
export const metadata: Metadata = {
  title: { absolute: "Transformations | Skins by Srishti" },
  description: "Real people, real results — before and after stories shared with consent.",
};

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

const PROMISE = [
  ["Same light, same angle", "Before and after photos are taken in matching conditions — no filters, no retouching."],
  ["Shared with consent", "Every image here is published with the client’s written permission. Identities stay private on request."],
  ["Results vary", "Every body responds in its own time. Your consultation sets realistic expectations for you."],
];
const tag = "absolute bottom-3 rounded-sm bg-ink px-2.5 py-1.5 font-jost text-[9px] font-medium uppercase tracking-[0.2em] text-ivory";

export default async function TransformationsPage() {
  await dbConnect();
  const items = await Transformation.find().sort({ createdAt: 1 }).select("name title beforeImage afterImage")
    .lean<{ name: string; title: string; beforeImage: string; afterImage: string }[]>();
  const hero = items[0];

  return (
    <main>
      <PageSchema path="/transformations" />
      <section className="flex flex-col gap-14 px-[5vw] pb-24 pt-10 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-6 lg:max-w-[460px] lg:flex-1">
          <Eyebrow>Transformations</Eyebrow>
          <Display as="h1" className="text-[clamp(44px,5.4vw,80px)]">Real people. Real results.</Display>
          <Body>Natural, healthy, long-lasting change — documented honestly, shared only with each client’s consent.</Body>
          {hero && <Label className="flex items-center gap-3 text-taupe"><ChevronsLeftRight className="size-[18px]" strokeWidth={1.5} />Drag the image to compare</Label>}
        </div>
        {hero && (
          <div className="flex min-w-0 flex-col gap-[18px] lg:flex-[2]">
            <CompareSlider before={hero.beforeImage} after={hero.afterImage} beforeAlt={`${hero.name} — before`} afterAlt={`${hero.name} — after`} className="aspect-[16/10]" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Label className="text-taupe">{hero.name}</Label>
                <Body className="text-base">{hero.title}</Body>
              </div>
              <Link href="/treatments/reversal-of-symptoms" className="flex items-center gap-2.5 font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-ink!">
                View program <ArrowRight className="size-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        )}
      </section>

      {items.length > 1 && (
        <section className="grid gap-x-10 gap-y-14 px-[5vw] pb-28 md:grid-cols-2">
          {items.map((t, i) => (
            <article key={t.name} className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-0.5">
                <Photo src={t.beforeImage} alt={`${t.name} — before`} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[4/5]"><span className={`${tag} left-3`}>Before</span></Photo>
                <Photo src={t.afterImage} alt={`${t.name} — after`} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[4/5]"><span className={`${tag} right-3`}>After</span></Photo>
              </div>
              <div className="flex flex-col gap-2 border-t border-stone pt-[18px]">
                <Label className="text-taupe">{STEP_NUMBER(i)}</Label>
                <Display as="h3" className="text-2xl">{t.name}</Display>
                <Body className="text-base">{t.title}</Body>
              </div>
            </article>
          ))}
        </section>
      )}

      {hero && (
        <section className="flex flex-col bg-ink md:flex-row">
          <Photo src="/images/founder-27.jpg" alt="A woman with her face turned to the sun among branches" className="min-h-[420px] md:min-h-[600px] md:flex-1">
            <Label className="absolute bottom-10 left-[5vw] text-white">Featured story</Label>
          </Photo>
          <div className="flex flex-col justify-center gap-7 px-[5vw] py-20 md:flex-[1.15]">
            <Eyebrow className="text-sand">Featured story · {hero.name}</Eyebrow>
            <p className="font-bodoni text-[clamp(26px,2.8vw,40px)] uppercase leading-[1.15] text-ivory">{hero.title}</p>
            <dl className="grid max-w-[560px] grid-cols-2 gap-6 border-t border-[#3B322C] pt-6">
              {[["Concern", "PCOD, diabetes, thyroid & more"], ["Program", "Reversal of all symptoms"]].map(([k, v]) => (
                <div key={k}><dt><Label className="text-dust">{k}</Label></dt><dd className="font-garamond text-[17px] text-ivory">{v}</dd></div>
              ))}
            </dl>
            <div><PillLink href="/experiences" tone="light" arrow>Client experiences</PillLink></div>
          </div>
        </section>
      )}

      <section className="flex flex-col gap-14 px-[5vw] py-24 md:flex-row md:py-28">
        <Intro eyebrow="Our promise" title="Honest results, honestly shown" className="md:max-w-[420px] md:flex-1" />
        <div className="grid gap-8 sm:grid-cols-3 md:flex-[2]">
          {PROMISE.map(([t, d]) => (
            <div key={t} className="flex flex-col gap-3 border-t border-ink pt-6">
              <Label className="text-[11px]">{t}</Label>
              <Body className="text-[17px]">{d}</Body>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner eyebrow="Your story next" title="Begin your own transformation"
        copy="Tell us your concern and we’ll design a protocol around your unique biology."
        primary={{ href: "/book-consultation", label: "Book a consultation" }} secondary={{ href: "/treatments", label: "Explore treatments" }}
        image="/images/book-16.jpg" imageAlt="Stone arches opening onto a lake at sunset" />
    </main>
  );
}
