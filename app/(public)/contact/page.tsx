import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import ContactForm from "@/components/v2/ContactForm";
import Faq from "@/components/v2/Faq";
import { Body, Display, Eyebrow, Intro, Label, Photo } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design contact.html (studio address/hours, map and unknown policies omitted until provided)
export const metadata: Metadata = {
  title: { absolute: "Contact | Skins by Srishti" },
  description: "Get in touch with Skins by Srishti — WhatsApp, call or send a message.",
};

const CHANNELS = [
  { href: "https://wa.me/919773579126", icon: MessageCircle, kicker: "Fastest", title: "WhatsApp", value: "+91 97735 79126" },
  { href: "tel:+919773579126", icon: Phone, kicker: "Speak to the team", title: "Call us", value: "+91 97735 79126" },
  { href: "mailto:info@skinsbysrishti.com", icon: Mail, kicker: "For detailed queries", title: "Email", value: "info@skinsbysrishti.com" },
  { href: "https://www.instagram.com/cosmetologistsrishti/", icon: FaInstagram, kicker: "Daily skin notes", title: "Instagram", value: "@cosmetologistsrishti" },
];
const FAQS = [
  { question: "How do I book my first consultation?", answer: "Use the Book a consultation form, or message us on WhatsApp. We'll confirm a slot — online or at home." },
  { question: "Which cities do you cover for home visits?", answer: "We currently visit homes across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad. Online consultations are available everywhere." },
];

export default function ContactPage() {
  return (
    <main>
      <PageSchema path="/contact" />
      <section className="flex flex-col md:min-h-[560px] md:flex-row md:gap-10 md:pl-[5vw]">
        <div className="flex flex-col justify-center gap-6 px-[5vw] py-10 md:flex-1 md:px-0">
          <Eyebrow>Get in touch</Eyebrow>
          <Display as="h1" className="text-[clamp(48px,6vw,92px)]">Let's talk about you</Display>
          <Body className="max-w-[440px]">A question about a treatment, a home visit or your first consultation — we're here, and we reply personally.</Body>
        </div>
        <Photo src="/images/founder-22.jpg" alt="A woman seated in white beneath stone arches by a lake" priority className="min-h-[380px] md:min-h-[520px] md:flex-[1.15] md:rounded-tl-[260px]" />
      </section>

      <section className="grid gap-4 px-[5vw] pt-[72px] sm:grid-cols-2 lg:grid-cols-4">
        {CHANNELS.map(({ href, icon: Icon, kicker, title, value }) => (
          <a key={title} href={href} className="flex min-h-[210px] flex-col gap-3.5 border border-stone p-7 text-ink! transition-colors hover:border-ink hover:bg-paper">
            <Icon className="size-[26px]" strokeWidth={1.3} />
            <Label className="text-taupe">{kicker}</Label>
            <Display as="h2" className="text-2xl">{title}</Display>
            <Body className="mt-auto text-[17px]">{value}</Body>
          </a>
        ))}
      </section>

      <section className="flex flex-col gap-14 px-[5vw] pb-28 pt-24 lg:flex-row">
        <div className="flex min-w-0 flex-col gap-7 lg:flex-[1.2]">
          <Intro eyebrow="Send a message" title="Quick enquiry" />
          <ContactForm />
        </div>
        <aside className="flex flex-col gap-7 lg:flex-1">
          <Photo src="/images/home-09.jpg" alt="Linen curtain beside a window with a mountain view" className="aspect-[4/3]" />
          <div className="border-b border-stone pb-5">
            <Label className="text-taupe">Consultations</Label>
            <Body className="mt-1.5">Start online or by phone — before you commit to any treatment.</Body>
          </div>
          <div>
            <Label className="text-taupe">At-home visits</Label>
            <Body className="mt-1.5">Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.</Body>
          </div>
        </aside>
      </section>

      <section className="flex flex-col gap-14 bg-linen px-[5vw] py-24 md:flex-row">
        <Intro eyebrow="Before you write" title="Booking & visits" className="md:max-w-[420px] md:flex-1" />
        <Faq items={FAQS} className="md:flex-[2]" />
      </section>
    </main>
  );
}