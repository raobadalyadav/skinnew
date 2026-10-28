"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { V2_GROUPS, type V2ConcernMeta, type V2Group } from "@/lib/v2/concern-meta";
import { BestSeller, Body, CircleLink, Display, Label, Photo, STEP_NUMBER } from "./ui";

export interface TreatmentCard { id: string; meta: V2ConcernMeta; price?: number; bestSeller: boolean }
type Filter = V2Group | "all";

type Props = { cards: TreatmentCard[]; total: number; intro: React.ReactNode };

// `?cat=hair` preselects a group (links from home and footer). The page stays statically
// rendered: until the URL is read, the unfiltered grid shows as the Suspense fallback.
export default function TreatmentsBrowser(props: Props) {
  return (
    <Suspense fallback={<Browser {...props} initial="all" />}>
      <BrowserFromUrl {...props} />
    </Suspense>
  );
}

function BrowserFromUrl(props: Props) {
  const pre = useSearchParams().get("cat");
  const initial = V2_GROUPS.some((g) => g.id === pre) ? (pre as Filter) : "all";
  return <Browser key={initial} {...props} initial={initial} />;
}

function Browser({ cards, total, intro, initial }: Props & { initial: Filter }) {
  const [cat, setCat] = useState<Filter>(initial);
  const shown = cards.filter((c) => cat === "all" || c.meta.group === cat);

  return (
    <>
      <div className="sticky top-[73px] z-10 flex flex-wrap items-center justify-between gap-3 border-y border-[#DCD3C8] bg-paper px-[5vw] py-3.5 sm:top-[97px]">
        <ToggleGroup
          value={[cat]}
          onValueChange={(v) => v[0] && setCat(v[0] as Filter)}
          aria-label="Filter treatments by concern"
          className="flex-wrap gap-1.5"
        >
          {V2_GROUPS.map((g) => (
            <ToggleGroupItem key={g.id} value={g.id}
              className="h-auto rounded-full border border-transparent bg-transparent px-4 py-2.5 font-jost text-[10px] font-medium uppercase tracking-[0.18em] text-ink hover:bg-transparent hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-transparent">
              {g.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="flex items-center gap-2.5 font-jost text-[10px] font-medium uppercase leading-snug tracking-[0.2em]" aria-live="polite">
          <span className="font-bodoni text-2xl">{cat === "all" ? total : shown.length}</span>
          Personalised<br />programs
        </p>
      </div>

      {intro}

      <div className="grid grid-cols-1 gap-x-7 gap-y-14 px-[5vw] pb-20 min-[481px]:grid-cols-2 md:pb-24 lg:grid-cols-4">
        {shown.map((c) => (
          <article key={c.id} className="flex flex-col gap-[18px]">
            <Photo src={c.meta.image} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[3/3.5] rounded-t-full">
              {c.bestSeller && <BestSeller className="absolute left-1/2 top-[18px] -translate-x-1/2" />}
            </Photo>
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-taupe">{STEP_NUMBER(cards.indexOf(c))}</Label>
                <Display as="h3" className="text-[22px] leading-[1.08]">{c.meta.name}</Display>
                {c.meta.sub && <Body className="text-[15px] text-taupe">{c.meta.sub}</Body>}
                <Body className="mt-1 text-base leading-normal">{c.meta.blurb}</Body>
                {c.price && <Label className="mt-1.5">Treatment starts from ₹{c.price.toLocaleString("en-IN")}</Label>}
              </div>
              <CircleLink href={`/v2/treatments/${c.id}`} label={`View ${c.meta.name}`} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
