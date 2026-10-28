import Image from "next/image";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// tailwind-merge drops a base `leading-*` when the caller passes a font size, so re-apply it last
// unless the caller chose their own line height.
const lead = (className: string | undefined, fallback: string) => (className?.includes("leading-") ? undefined : fallback);

// Link colours use Tailwind's important modifier (`text-ivory!`): globals.css has an unlayered
// `a { color: inherit }` (relied on by v1) that would otherwise win over layered utilities.

// v2 design primitives — the design's repeated type styles and controls as Tailwind components.

export function Eyebrow({ className, ...p }: React.ComponentProps<"p">) {
  return <p className={cn("font-jost text-[11px] font-medium uppercase tracking-[0.22em] text-umber", className, lead(className, "leading-tight"))} {...p} />;
}

type DisplayTag = "h1" | "h2" | "h3" | "p" | "span";
export function Display({ as: Tag = "h2", className, ...p }: React.ComponentProps<"h2"> & { as?: DisplayTag }) {
  return <Tag className={cn("font-bodoni font-normal uppercase tracking-[-0.01em] text-ink", className, lead(className, "leading-[1.02]"))} {...p} />;
}

export function Body({ className, ...p }: React.ComponentProps<"p">) {
  return <p className={cn("font-garamond text-lg text-bark", className, lead(className, "leading-[1.55]"))} {...p} />;
}

export function Label({ className, ...p }: React.ComponentProps<"p">) {
  return <p className={cn("font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-ink", className, lead(className, "leading-normal"))} {...p} />;
}

export const pill = cva(
  "inline-flex min-h-12 items-center justify-center gap-3.5 whitespace-nowrap rounded-full px-7 font-jost text-[11px] font-medium uppercase leading-none tracking-[0.2em] transition-colors",
  {
    variants: {
      tone: {
        dark: "bg-ink text-ivory! hover:bg-[#2E2621]",
        outline: "border border-ink text-ink! hover:bg-ink hover:text-ivory!",
        light: "border border-ivory text-ivory! hover:bg-ivory hover:text-ink!",
      },
    },
    defaultVariants: { tone: "dark" },
  },
);

type PillProps = VariantProps<typeof pill> & { href: string; className?: string; children: React.ReactNode; arrow?: boolean; external?: boolean };
export function PillLink({ href, tone, className, children, arrow, external }: PillProps) {
  const content = <>{children}{arrow && <ArrowRight className="size-4" strokeWidth={1.5} />}</>;
  return external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")
    ? <a href={href} className={cn(pill({ tone }), className)}>{content}</a>
    : <Link href={href} className={cn(pill({ tone }), className)}>{content}</Link>;
}

export function CircleLink({ href, label, className, size = "md" }: { href: string; label: string; className?: string; size?: "sm" | "md" }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn("inline-flex flex-none items-center justify-center rounded-full border border-ink text-ink! transition-colors hover:bg-ink hover:text-ivory!", size === "md" ? "size-12" : "size-10", className)}
    >
      <ArrowRight className={size === "md" ? "size-4" : "size-3.5"} strokeWidth={1.5} />
    </Link>
  );
}

// Image block on the design's warm placeholder tone; `className` sets size/shape (e.g. rounded-t-full arches)
export function Photo({ src, alt = "", className, imgClassName, sizes = "(min-width: 768px) 50vw, 100vw", priority, children }:
  { src: string; alt?: string; className?: string; imgClassName?: string; sizes?: string; priority?: boolean; children?: React.ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden bg-[#A8714F]", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
      {children}
    </div>
  );
}

export function BestSeller({ className }: { className?: string }) {
  // The only red on the site (newchanges.md §12)
  return <span className={cn("rounded-full bg-[#C62828] px-3.5 py-2 font-jost text-[9.5px] font-medium uppercase leading-none tracking-[0.2em] whitespace-nowrap text-white", className)}>Best seller</span>;
}

export function Section({ className, ...p }: React.ComponentProps<"section">) {
  return <section className={cn("px-[5vw]", className)} {...p} />;
}

// Section intro: eyebrow + heading (+ optional copy), the design's most repeated block
export function Intro({ eyebrow, title, children, className, dark }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <Eyebrow className={dark ? "text-sand" : undefined}>{eyebrow}</Eyebrow>
      <Display className={cn("text-[clamp(32px,3.6vw,50px)]", dark && "text-ivory")}>{title}</Display>
      {children}
    </div>
  );
}

export const STEP_NUMBER = (i: number) => String(i + 1).padStart(2, "0");
