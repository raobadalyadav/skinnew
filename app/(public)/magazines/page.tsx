import type { Metadata } from "next";
import { getMagazines } from "@/lib/v2/magazines";
import { Body, Display, Eyebrow, Intro, Label, Photo, PillLink } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design magazines.html — the archive shows the brand's own magazines from the DB
// (the design's press-feature placeholders had no real headlines or dates).
export const metadata: Metadata = {
  title: { absolute: "Magazines & Press | Skins by Srishti" },
  description: "Print features covering clinical breakthroughs, signature protocols and the science behind Skins by Srishti.",
};

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

const PRESS = [
  { name: "Forbes", className: "text-[26px] tracking-[0.04em]" },
  { name: "The Times of India", className: "text-[19px] normal-case italic" },
  { name: "The Hindu", className: "text-[21px] normal-case" },
  { name: "Hindustan Times", className: "text-lg" },
  { name: "Mid-Day", className: "text-[22px] normal-case font-medium" },
];
const mast = "absolute left-0 right-0 top-4 text-center font-bodoni text-[clamp(20px,2.4vw,34px)] uppercase tracking-[0.12em] text-ivory";

export default async function MagazinesPage() {
  const magazines = await getMagazines();
  const lead = magazines[0];

  return (
    <main>
      <PageSchema path="/magazines" />
      <section className="flex flex-col gap-14 px-[5vw] pb-24 pt-[72px] md:flex-row md:items-center">
        <div className="flex flex-col gap-6 md:flex-1">
          <Eyebrow>Publications</Eyebrow>
          <Display as="h1" className="text-[clamp(46px,6vw,92px)]">Explore our magazines</Display>
          <Body className="max-w-[460px]">Print features covering clinical breakthroughs, signature protocols and the science behind Skins by Srishti.</Body>
          <div className="flex flex-wrap gap-3">
            <PillLink href="#archive">Browse features</PillLink>
            <PillLink href="#press" tone="outline">Press enquiries</PillLink>
          </div>
        </div>
        <div className="relative min-h-[440px] md:min-h-[560px] md:flex-[1.1]">
          <Photo src="/images/home-03.jpg" className="absolute left-[4%] top-[14%] aspect-[3/4] w-[44%] -rotate-6 shadow-xl"><span className={mast}>Skins</span></Photo>
          <Photo src="/images/founder-27.jpg" className="absolute right-[4%] top-[10%] aspect-[3/4] w-[44%] rotate-[5deg] shadow-xl"><span className={mast}>Skins</span></Photo>
          <Photo src={lead?.cover || "/images/founder-23.jpg"} alt={lead ? `${lead.title} — ${lead.issue} cover` : ""} priority
            className="absolute left-1/4 top-0 z-10 aspect-[3/4] w-1/2 shadow-2xl">
            {lead ? <Label className="absolute bottom-4 left-4 rounded-sm bg-ink/80 px-2.5 py-1.5 text-ivory">{lead.issue}</Label> : <span className={mast}>Skins</span>}
          </Photo>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bg-ink px-[5vw] py-11">
        <Label className="text-dust">As featured in</Label>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-4">
          {PRESS.map((p) => <span key={p.name} className={`font-bodoni uppercase text-ivory ${p.className}`}>{p.name}</span>)}
        </div>
      </section>

      <section id="archive" className="flex scroll-mt-28 flex-col gap-10 px-[5vw] py-24 md:py-28">
        <Intro eyebrow="The archive" title="Skins by Srishti, in print" />
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {magazines.map((m) => (
            <article key={m.id} className="flex flex-col gap-[18px]">
              <a href={m.pdfUrl} target="_blank" rel="noopener noreferrer" aria-label={`Read ${m.title} — ${m.issue} (PDF)`} className="block transition-transform hover:-translate-y-1">
                <Photo src={m.cover} alt={`${m.title} — ${m.issue} cover`} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[3/4] shadow-lg" />
              </a>
              <div className="flex flex-col gap-2">
                <Label className="text-taupe">{m.issue} · {m.pageCount} pages</Label>
                <Display as="h3" className="text-2xl">{m.title}</Display>
                {m.description && <Body className="text-[17px]">{m.description}</Body>}
                <a href={m.pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-1.5 font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-ink! underline underline-offset-4">Read the magazine</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="press" className="flex scroll-mt-28 flex-col bg-linen md:flex-row">
        <Photo src="/images/founder-24.jpg" alt="A pale stone with a flowering branch in soft light" className="min-h-[360px] md:min-h-[460px] md:flex-1 md:rounded-r-[230px]" />
        <div className="flex flex-col justify-center gap-6 px-[5vw] py-20 md:flex-1">
          <Eyebrow>Press & collaborations</Eyebrow>
          <Display className="text-[clamp(32px,3.8vw,54px)]">Writing about regenerative aesthetics?</Display>
          <Body className="max-w-[460px]">For interviews, expert quotes and editorial collaborations with Srishti, write to us — we respond to press enquiries personally.</Body>
          <div className="flex flex-wrap gap-3">
            <PillLink href="mailto:info@skinsbysrishti.com?subject=Press%20enquiry">Email press team</PillLink>
            <PillLink href="/professional-journey" tone="outline">Srishti’s profile</PillLink>
          </div>
        </div>
      </section>
    </main>
  );
}
