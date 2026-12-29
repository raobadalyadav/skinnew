import type { Metadata } from "next";
import { CONCERNS } from "@/lib/concerns";
import { V2_CONCERNS } from "@/lib/v2/concern-meta";
import { getAllConcernPrices } from "@/lib/v2/concern-data";
import TreatmentsBrowser, { type TreatmentCard } from "@/components/v2/TreatmentsBrowser";
import { BestSeller, Body, CircleLink, Display, Eyebrow, Label, Photo, PillLink } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design treatments.html
export const metadata: Metadata = {
  title: { absolute: "Treatments | Skins by Srishti" },
  description: "Personalised, non-invasive treatments for skin, hair, body and wellness.",
};

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

const ALL = Object.values(CONCERNS).flat();
const BANNER_ID = "reversal-fat-loss"; // the 13th programme is the banner below the grid

export default async function TreatmentsPage() {
  const prices = await getAllConcernPrices();
  const cards: TreatmentCard[] = Object.entries(V2_CONCERNS)
    .filter(([id]) => id !== BANNER_ID)
    .map(([id, meta]) => ({ id, meta, price: prices[id], bestSeller: !!ALL.find((c) => c.id === id)?.bestSeller }));
  const banner = V2_CONCERNS[BANNER_ID];

  return (
    <main>
      <PageSchema path="/treatments" />
      <Photo src="/images/treatments-13.jpg" alt="Woman with face lifted to the light" priority imgClassName="object-[70%_30%]"
        className="flex min-h-[460px] flex-col justify-end bg-[#C9A47F] md:min-h-[560px]">
        <div className="relative flex max-w-[640px] flex-col gap-6 bg-linear-to-r from-[#EADBC8]/95 via-[#EADBC8]/70 to-transparent px-[5vw] py-14 md:py-20">
          <Eyebrow>Personalised treatments</Eyebrow>
          <Display as="h1" className="text-[clamp(40px,6vw,92px)]">Real concerns. Real transformations.</Display>
          <Body className="max-w-[420px]">Advanced, non-invasive treatments designed around your unique biology, lifestyle and goals.</Body>
        </div>
      </Photo>

      <TreatmentsBrowser
        cards={cards}
        total={cards.length + 1}
        intro={
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7 px-[5vw] pb-14 pt-16 md:pt-[72px]">
            <div className="flex flex-col gap-5">
              <Eyebrow>Explore by concern</Eyebrow>
              <Display className="text-[clamp(36px,4.6vw,66px)]">How can we transform you?</Display>
            </div>
            <div className="flex max-w-[420px] flex-col gap-5">
              <Body>Explore our specialised treatments designed for real concerns. Each program is personalised, non-invasive and backed by regenerative science.</Body>
              <div><PillLink href="/book-consultation" tone="outline" arrow>Book a consultation</PillLink></div>
            </div>
          </div>
        }
      />

      {/* 13 · Reversal of symptoms + fat loss */}
      <Photo src={banner.image} alt="" className="flex min-h-[360px] flex-col justify-between gap-8 px-[5vw] py-16 md:flex-row md:items-center">
        <div aria-hidden className="absolute inset-0 bg-ink/60" />
        <div className="relative flex max-w-[460px] flex-col gap-5">
          <Display as="h2" className="text-[clamp(28px,3.4vw,46px)] text-ivory"><span className="mr-3.5">13</span>{banner.name}</Display>
          <Body className="text-[#E4DBCF]">{banner.blurb}</Body>
          <p className="flex flex-wrap items-center gap-3 font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-ivory">
            <BestSeller />{ALL.find((c) => c.id === BANNER_ID)?.priceText}
          </p>
          <div><CircleLink href={`/treatments/${BANNER_ID}`} label={`View ${banner.name}`} className="border-ivory text-ivory! hover:bg-ivory hover:text-ink!" /></div>
        </div>
        <div className="relative flex flex-col gap-3">
          {["Heal", "Balance", "Transform"].map((t) => <Label key={t} className="text-ivory">{t}</Label>)}
          <Label className="text-ivory">In a more<br />confident you</Label>
        </div>
      </Photo>
    </main>
  );
}
