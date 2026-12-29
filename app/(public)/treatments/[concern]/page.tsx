import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CONCERNS } from "@/lib/concerns";
import { V2_CONCERNS, V2_GROUPS } from "@/lib/v2/concern-meta";
import { getConcernDetail } from "@/lib/v2/concern-data";
import OfferBadge, { formatLakh } from "@/components/OfferBadge";
import CtaBanner from "@/components/v2/CtaBanner";
import Faq from "@/components/v2/Faq";
import { BestSeller, Body, CircleLink, Display, Eyebrow, Intro, Label, Photo, PillLink, STEP_NUMBER } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Concern detail — ported from design treatments-acne.html, generalised to every concern.
// Sections render only when there is real data behind them (no design placeholders on screen).

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

type Params = { params: Promise<{ concern: string }> };

export function generateStaticParams() {
  return Object.keys(V2_CONCERNS).map((concern) => ({ concern }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { concern } = await params;
  const m = V2_CONCERNS[concern];
  if (!m) return {};
  return { title: { absolute: `${m.name.replace(/^./, (c) => c.toUpperCase())} | Skins by Srishti` }, description: m.blurb };
}

// The client's own journey copy (SEO brief §1, "How Your Treatment Journey Works")
const JOURNEY = [
  { when: "Step 01", title: "Consultation", text: "Tell us what you want help with — your concern, history and goals." },
  { when: "Step 02", title: "Assessment", text: "Your concern, treatment history and relevant health information are reviewed." },
  { when: "Step 03", title: "Personalised plan", text: "A suitable treatment or combination is recommended for you." },
  { when: "Ongoing", title: "Treatment & review", text: "Sessions at home, with your response reviewed and the protocol adjusted." },
];

// Design copy for the acne page's "Is this for you?" section
const ACNE_TYPES = [
  ["Active breakouts", "Inflamed papules and pustules that come and go."],
  ["Hormonal acne", "Jawline and chin flare-ups linked to cycles or PCOD."],
  ["Blackheads & whiteheads", "Congested pores and uneven texture."],
  ["Body acne", "Breakouts on the back, chest and shoulders."],
  ["Post-acne marks", "Dark spots left behind once breakouts settle."],
];

const AT_HOME = ["Specialist visits at a time that suits you", "All equipment brought to you", "One practitioner from assessment to review", "Progress reviewed at every visit"];
const crumb = "font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-taupe!";

export default async function ConcernPage({ params }: Params) {
  const { concern: id } = await params;
  const meta = V2_CONCERNS[id];
  const detail = meta ? await getConcernDetail(id) : null;
  if (!meta || !detail) notFound();
  const { concern, service, price } = detail;

  const ids = Object.keys(V2_CONCERNS);
  const groupLabel = V2_GROUPS.find((g) => g.id === meta.group)?.label ?? "";
  const bookHref = (area?: string) => `/book-consultation?${new URLSearchParams({ concern: id, ...(area ? { area } : {}) })}`;
  const v1Category = Object.keys(CONCERNS).find((k) => CONCERNS[k].some((c) => c.id === id));

  const sessions = [...new Set((service?.variants ?? []).map((v) => v.sessions).filter(Boolean))].sort((a, b) => a! - b!);
  const stats = [
    { label: "Sessions", value: sessions.length ? sessions.join(" · ") : service?.treatmentProtocol?.recommendedProgram },
    { label: "Per session", value: service?.treatmentProtocol?.duration || service?.duration },
    { label: "Downtime", value: service?.treatmentProtocol?.downtime },
    { label: "Where", value: "At home" },
  ].filter((s) => s.value);

  const investment = concern.priceText
    ?? (price ? (price >= 1000000 ? `From ${formatLakh(price)}` : `From ₹${price.toLocaleString("en-IN")}`) : "Shared after consultation");
  const aftercare = (service?.afterTreatment ?? []).slice(0, 4);
  const faqs = service?.faqs ?? [];
  const related = [...ids.filter((x) => x !== id && V2_CONCERNS[x].group === meta.group), ...ids.filter((x) => x !== id && V2_CONCERNS[x].group !== meta.group)].slice(0, 3);

  return (
    <main>
      <PageSchema path={`/treatments/${id}`} />
      <nav aria-label="Breadcrumb" className="px-[5vw] pb-2 pt-4">
        <ol className="flex flex-wrap items-center gap-2.5">
          <li><Link href="/treatments" className={crumb}>Treatments</Link></li>
          <li aria-hidden className="text-[#9C8E80]">/</li>
          <li><Link href={`/treatments?cat=${meta.group}`} className={crumb}>{groupLabel}</Link></li>
          <li aria-hidden className="text-[#9C8E80]">/</li>
          <li aria-current="page"><Label>{meta.name}</Label></li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="flex flex-col md:min-h-[680px] md:flex-row md:gap-10 md:pl-[5vw]">
        <div className="flex flex-col justify-center gap-7 px-[5vw] py-10 md:flex-1 md:px-0">
          <Eyebrow>{groupLabel} · Program {STEP_NUMBER(ids.indexOf(id))}</Eyebrow>
          <Display as="h1" className={meta.name.length > 16 ? "text-[clamp(40px,5vw,76px)]" : "text-[clamp(56px,7vw,110px)]"}>{meta.name}</Display>
          {(meta.sub || concern.treatment) && (
            <Display as="p" className="text-xl tracking-[0.04em] text-umber">{[meta.sub, concern.treatment].filter(Boolean).join(" · ")}</Display>
          )}
          <Body className="max-w-[440px]">{meta.blurb}</Body>
          {(concern.bestSeller || service?.offerLabel) && (
            <div className="flex flex-wrap gap-2.5">
              {concern.bestSeller && <BestSeller />}
              {service?.offerLabel && <OfferBadge label={service.offerLabel} />}
            </div>
          )}
          <div className="flex flex-wrap gap-3.5">
            <PillLink href={bookHref()} arrow>Customised plan</PillLink>
            {concern.serviceSlug && v1Category && <PillLink href={`/services/${v1Category}/${concern.serviceSlug}`} tone="outline">Treatment details</PillLink>}
            <PillLink href="/contact" tone="outline">Ask a question</PillLink>
          </div>
          {stats.length > 0 && (
            <dl className="mt-4 grid max-w-[580px] grid-cols-2 gap-5 border-t border-stone pt-[22px] sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt><Label className="text-taupe">{s.label}</Label></dt>
                  <dd className="mt-1.5 font-bodoni text-[22px] uppercase leading-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <Photo src={meta.image} priority imgClassName="object-[50%_40%]" className="min-h-[420px] md:min-h-[640px] md:flex-[1.15] md:rounded-tl-[260px]" />
      </section>

      {/* Area of concern (spec §3/§4) — each area books straight into the lead form */}
      {concern.areas && (
        <section className="flex flex-col gap-10 px-[5vw] pt-20 md:flex-row md:gap-14 md:pt-24">
          <Intro eyebrow="Area of concern" title="Where would you like to start?" className="md:max-w-[420px] md:flex-1" />
          <div className="grid gap-x-10 md:flex-[2] md:grid-cols-2">
            {concern.areas.map((a) => (
              <Link key={a} href={bookHref(a)} className="group flex items-center justify-between gap-3 border-t border-ink py-[22px]">
                <span className="font-bodoni text-xl uppercase">{a}</span>
                <span aria-hidden className="flex size-10 items-center justify-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-ivory">
                  <ArrowRight className="size-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {id === "acne" && (
        <section className="flex flex-col gap-10 px-[5vw] pt-24 md:flex-row md:gap-14 md:pt-28">
          <Intro eyebrow="Is this for you?" title="Every kind of acne, understood" className="md:max-w-[420px] md:flex-1">
            <Body>Acne looks different on everyone. Your protocol depends on which type you have — and why.</Body>
          </Intro>
          <div className="grid gap-x-10 md:flex-[2] md:grid-cols-2">
            {ACNE_TYPES.map(([t, d]) => (
              <div key={t} className="flex flex-col gap-2 border-t border-ink py-[22px]">
                <Display as="h3" className="text-xl">{t}</Display>
                <Body className="text-[17px]">{d}</Body>
              </div>
            ))}
            <div className="flex flex-col gap-2 border-t border-ink py-[22px]">
              <Display as="h3" className="text-xl">Pitted scars?</Display>
              <Body className="text-[17px]">See our <Link href="/treatments/acne-scars" className="underline underline-offset-[3px]">acne scars program</Link>.</Body>
            </div>
          </div>
        </section>
      )}

      {/* Journey */}
      <section className="mt-20 flex flex-col gap-14 bg-ink px-[5vw] py-24 md:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-5">
            <Eyebrow className="text-sand">Your program</Eyebrow>
            <Display className="text-[clamp(34px,4vw,56px)] text-ivory">How your plan unfolds</Display>
          </div>
          <Body className="max-w-[380px] text-smoke">Each stage is adjusted to how you respond — progress is reviewed at every visit.</Body>
        </div>
        <ol className="grid gap-0.5 bg-char sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((s) => (
            <li key={s.title} className="flex flex-col gap-3.5 bg-ink py-8 pr-7 sm:px-7 sm:first:pl-0">
              <Label className="text-dust">{s.when}</Label>
              <Display as="h3" className="text-2xl text-ivory">{s.title}</Display>
              <Body className="text-[17px] text-smoke">{s.text}</Body>
            </li>
          ))}
        </ol>
      </section>

      {/* Setting + investment */}
      <section className="flex flex-col gap-14 px-[5vw] py-24 md:flex-row md:py-28">
        <Intro eyebrow="At-home aesthetics" title="Your plan, in your own space" className="justify-center md:flex-[1.2]">
          <Body className="max-w-[520px]">Selected treatments are delivered at home across Delhi, Gurgaon, Noida, Ghaziabad and Faridabad. Availability can depend on the treatment and location.</Body>
        </Intro>
        <div className="flex flex-col gap-6 bg-linen p-8 md:flex-1 md:p-10">
          <Display as="h3" className="text-[28px]">At-home luxury</Display>
          <ul>
            {AT_HOME.map((t) => (
              <li key={t} className="flex items-start gap-3.5 border-t border-stone py-3.5">
                <Check className="mt-1 size-4 flex-none" strokeWidth={1.5} />
                <Body className="text-[17px]">{t}</Body>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink pt-5">
            <div>
              <Label className="text-taupe">{price && !concern.priceText ? "Treatment starts from" : "Investment"}</Label>
              <p className="mt-1 font-bodoni text-2xl uppercase">{investment}</p>
            </div>
            <PillLink href={bookHref()}>Customised plan</PillLink>
          </div>
        </div>
      </section>

      {aftercare.length > 0 && (
        <section className="flex flex-col gap-10 pb-24 md:flex-row md:items-center md:gap-14 md:pb-28 md:pr-[5vw]">
          <Photo src="/images/home-09.jpg" alt="Linen curtain beside a window with a mountain view" className="min-h-[360px] md:min-h-[480px] md:flex-1 md:rounded-r-[240px]" />
          <div className="flex flex-col gap-6 px-[5vw] md:flex-1 md:pr-0">
            <Intro eyebrow="Between sessions" title="Aftercare that protects your progress" />
            <div className="mt-2 grid grid-cols-2 gap-x-8 gap-y-7">
              {aftercare.map((t, i) => (
                <div key={t} className="flex flex-col gap-2">
                  <Label className="text-taupe">{STEP_NUMBER(i)}</Label>
                  <Body className="text-[17px]">{t}</Body>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="flex flex-col gap-14 bg-linen px-[5vw] py-24 md:flex-row">
          <Intro eyebrow={`${meta.name} FAQs`} title="Good questions, honest answers" className="md:max-w-[420px] md:flex-1">
            <div><PillLink href="/contact" tone="outline">Ask something else</PillLink></div>
          </Intro>
          <Faq items={faqs} className="md:flex-[2]" />
        </section>
      )}

      {/* Related */}
      <section className="flex flex-col gap-12 px-[5vw] py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Intro eyebrow="Often paired with" title="Related treatments" />
          <PillLink href="/treatments" tone="outline">All treatments</PillLink>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => {
            const rm = V2_CONCERNS[r];
            return (
              <article key={r} className="flex flex-col gap-[22px]">
                <Photo src={rm.image} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[3/3.6] rounded-t-full" />
                <div className="flex items-start justify-between gap-3 border-t border-stone pt-[18px]">
                  <div>
                    <Label className="text-taupe">{STEP_NUMBER(ids.indexOf(r))} · {V2_GROUPS.find((g) => g.id === rm.group)?.label}</Label>
                    <Display as="h3" className="mb-2 mt-1.5 text-[22px]">{rm.name}</Display>
                    <Body className="text-base">{rm.blurb}</Body>
                  </div>
                  <CircleLink href={`/treatments/${r}`} label={`View ${rm.name}`} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBanner eyebrow="It starts with a conversation" title="Let’s design your plan"
        primary={{ href: bookHref(), label: "Customised plan" }} secondary={{ href: "/contact", label: "Talk to us first" }} />
    </main>
  );
}
