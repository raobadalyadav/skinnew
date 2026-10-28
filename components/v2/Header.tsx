"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { pill } from "./ui";

const ABOUT = [
  { href: "/v2/founder", label: "Her journey" },
  { href: "/v2/professional-journey", label: "Professional journey" },
  { href: "/v2/magazines", label: "Magazines & press" },
];
const MAIN = [
  { href: "/v2/treatments", label: "Treatments" },
  { href: "/v2/science", label: "Science" },
  { href: "/v2/transformations", label: "Transformations" },
  { href: "/v2/experiences", label: "Experiences" },
  { href: "/v2/blog", label: "Blog" },
  { href: "/v2/contact", label: "Contact" },
];

const navLink = "inline-flex items-center gap-1.5 whitespace-nowrap border-b py-3.5 font-jost text-[10.5px] font-medium uppercase leading-none tracking-[0.2em] text-ink!";

export default function Header() {
  const path = usePathname() || "/v2";
  const [open, setOpen] = useState(false);
  const active = (href: string) => path === href || path.startsWith(href + "/");
  const aboutActive = ABOUT.some((a) => active(a.href));

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2DAD0] bg-cream">
      <div className="flex items-center justify-between gap-6 px-[5vw] py-3.5 sm:py-[22px]">
        <Link href="/v2" aria-label="Skins by Srishti, home" className="flex flex-none flex-col gap-0.5 text-ink">
          <span className="font-bodoni text-[28px] uppercase leading-none tracking-[0.02em] sm:text-[34px]">Skins</span>
          <span className="pl-0.5 font-jost text-[8px] font-medium uppercase leading-normal tracking-[0.3em]">by Srishti</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[30px] xl:flex">
          <div className="group relative">
            <Link href="/v2/founder" aria-haspopup="true" className={cn(navLink, aboutActive ? "border-ink" : "border-transparent hover:border-mist")}>
              About <ChevronDown className="size-2.5" strokeWidth={2} />
            </Link>
            <div className="invisible absolute left-[-22px] top-full flex min-w-[250px] translate-y-1.5 flex-col border border-[#DCD3C8] bg-[#FBF9F6] py-2.5 opacity-0 shadow-[0_18px_40px_-22px_rgba(20,17,15,.35)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {ABOUT.map((a) => (
                <Link key={a.href} href={a.href} aria-current={active(a.href) ? "page" : undefined}
                  className={cn("px-[22px] py-[13px] font-jost text-[10px] font-medium uppercase leading-tight tracking-[0.18em] text-ink hover:bg-cream", active(a.href) && "bg-linen")}>
                  {a.label}
                </Link>
              ))}
            </div>
          </div>
          {MAIN.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={cn(navLink, active(l.href) ? "border-ink" : "border-transparent hover:border-mist")}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-3">
          <Link href="/v2/book-consultation" className={cn(pill(), "min-h-11 px-[18px] text-[9.5px] tracking-[0.14em] sm:min-h-12 sm:px-[26px] sm:text-[11px] sm:tracking-[0.2em]")}>
            <span className="hidden sm:inline">Book a consultation</span>
            <span className="sm:hidden">Book now</span>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Menu" className="flex size-11 items-center justify-center rounded-full border border-ink text-ink sm:size-12 xl:hidden">
              <Menu className="size-[18px]" strokeWidth={1.5} />
            </SheetTrigger>
            <SheetContent side="top" className="max-h-dvh overflow-y-auto border-[#DCD3C8] bg-cream px-[5vw] pb-8 pt-16 text-ink">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav aria-label="Mobile" className="flex flex-col" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
                {[{ href: "/v2", label: "Home" }, { href: "/v2/founder", label: "About" }].map((l) => (
                  <Link key={l.label} href={l.href} className={cn("border-b border-[#DCD3C8] py-4 font-bodoni text-[21px] uppercase leading-tight sm:text-2xl", (l.href === "/v2" ? path === "/v2" : aboutActive) && "text-clay!")}>{l.label}</Link>
                ))}
                <div className="flex flex-col border-b border-[#DCD3C8] pb-2.5 pl-[18px] pt-0.5">
                  {ABOUT.map((a) => (
                    <Link key={a.href} href={a.href} className={cn("py-[13px] font-jost text-[10.5px] font-medium uppercase leading-none tracking-[0.2em]", active(a.href) && "text-clay!")}>{a.label}</Link>
                  ))}
                </div>
                {MAIN.map((l) => (
                  <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
                    className={cn("border-b border-[#DCD3C8] py-4 font-bodoni text-[21px] uppercase leading-tight hover:text-clay sm:text-2xl", active(l.href) && "text-clay!")}>{l.label}</Link>
                ))}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link href="/v2/book-consultation" className={pill()}>Book a consultation</Link>
                  <a href="https://wa.me/919773579126" className={pill({ tone: "outline" })}>WhatsApp us</a>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
