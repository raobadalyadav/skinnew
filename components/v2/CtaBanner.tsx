import { Display, Eyebrow, Photo, PillLink } from "./ui";

// Closing band used across pages: sand panel + arched photo
export default function CtaBanner({ eyebrow, title, copy, primary, secondary, image = "/v2/images/home-12.jpg", imageAlt = "A woman in warm light beside white flowers" }: {
  eyebrow: string; title: string; copy?: string;
  primary: { href: string; label: string }; secondary?: { href: string; label: string };
  image?: string; imageAlt?: string;
}) {
  return (
    <section className="flex flex-col bg-sand md:flex-row">
      <div className="flex flex-1 flex-col justify-center gap-6 px-[5vw] py-12 md:py-20">
        <Eyebrow className="text-[#2A211B]">{eyebrow}</Eyebrow>
        <Display className="text-[clamp(36px,4.6vw,66px)]">{title}</Display>
        {copy && <p className="max-w-[420px] font-garamond text-lg leading-[1.55] text-[#2A211B]">{copy}</p>}
        <div className="flex flex-wrap gap-3.5">
          <PillLink href={primary.href} arrow>{primary.label}</PillLink>
          {secondary && <PillLink href={secondary.href} tone="outline">{secondary.label}</PillLink>}
        </div>
      </div>
      <Photo src={image} alt={imageAlt} className="min-h-[340px] md:min-h-[480px] md:flex-[1.3] md:rounded-tl-[260px]" />
    </section>
  );
}
