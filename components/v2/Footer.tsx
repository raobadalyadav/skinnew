import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import NewsletterForm from "./NewsletterForm";

const EXPLORE = [
  ["/v2", "Home"], ["/v2/founder", "About Srishti"], ["/v2/professional-journey", "Professional journey"],
  ["/v2/magazines", "Magazines & press"], ["/v2/science", "Clinical science"], ["/v2/transformations", "Transformations"],
  ["/v2/experiences", "Client experiences"], ["/v2/blog", "Blog"],
] as const;
const TREATMENTS = [
  ["/v2/treatments?cat=wellness", "Vegan stem cell IV drip"], ["/v2/treatments?cat=skin", "Face"], ["/v2/treatments?cat=body", "Body"],
  ["/v2/treatments?cat=hair", "Hair"], ["/v2/treatments?cat=body", "Non-invasive fat loss"], ["/v2/treatments", "All treatments"],
] as const;
const SOCIAL = [
  ["https://www.instagram.com/skinsbysrishti/", "Instagram", FaInstagram],
  ["https://www.youtube.com/@SkinsbySrishti", "YouTube", FaYoutube],
  ["https://www.linkedin.com/company/skins-by-srishti/", "LinkedIn", FaLinkedinIn],
  ["https://wa.me/919773579126", "WhatsApp", FaWhatsapp],
] as const;

const colTitle = "mb-[18px] font-jost text-[10px] font-medium uppercase leading-normal tracking-[0.2em] text-[#8C7F73]";
const colLink = "font-garamond text-[17px] leading-snug text-ivory! hover:text-sand!";

export default function Footer() {
  return (
    <footer className="bg-ink text-smoke">
      <div className="flex flex-wrap items-end justify-between gap-7 border-b border-[#2E2621] px-[5vw] pb-10 pt-14 sm:pb-14 sm:pt-[72px]">
        <div className="max-w-[560px]">
          <p className="font-jost text-[11px] font-medium uppercase leading-tight tracking-[0.22em] text-sand">Stay in the glow</p>
          <h2 className="my-3 font-bodoni text-[clamp(28px,3.2vw,44px)] uppercase leading-[1.05] text-ivory">Exclusive offers &amp; wellness insights</h2>
          <p className="font-garamond text-[17px] leading-[1.55] text-mist">New treatments, skin tips and members-only deals, delivered monthly.</p>
        </div>
        <NewsletterForm />
      </div>

      <div className="grid grid-cols-1 gap-9 px-[5vw] pb-10 pt-12 sm:grid-cols-2 sm:gap-10 sm:pb-14 sm:pt-16 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col gap-[18px]">
          <div>
            <Link href="/v2" aria-label="Skins by Srishti, home" className="font-bodoni text-[40px] uppercase leading-none tracking-[0.02em] text-ivory!">Skins</Link>
            <p className="pl-0.5 font-jost text-[7px] font-medium uppercase leading-normal tracking-[0.3em] text-[#8C7F73]">by Srishti</p>
          </div>
          <p className="font-garamond text-[17px] leading-[1.55] text-mist">Advanced regenerative aesthetics and wellness — rooted in science, delivered with precision.</p>
          <p className="font-garamond text-xl italic leading-[1.35] text-ivory">“Timeless beauty begins with wellness.”</p>
          <div className="flex gap-2.5">
            {SOCIAL.map(([href, label, Icon]) => (
              <a key={label} href={href} aria-label={label} className="flex size-11 items-center justify-center rounded-full border border-umber text-ivory! hover:border-ivory">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        {([["Explore", EXPLORE], ["Treatments", TREATMENTS]] as const).map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h3 className={colTitle}>{title}</h3>
            <ul className="flex flex-col gap-3">
              {links.map(([href, label]) => <li key={label}><Link href={href} className={colLink}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div className="flex flex-col gap-3">
          <h3 className={colTitle}>Get in touch</h3>
          <a href="tel:+919773579126" className={colLink}>+91 97735 79126</a>
          <a href="mailto:info@skinsbysrishti.com" className={colLink}>info@skinsbysrishti.com</a>
          <a href="mailto:service@skinsbysrishti.com" className={colLink}>service@skinsbysrishti.com</a>
          <p className="font-garamond text-[15px] leading-[1.55] text-mist">At-home across Delhi · Noida · Gurgaon · Ghaziabad · Faridabad</p>
          <Link href="/v2/book-consultation" className="mt-2 inline-flex min-h-12 items-center gap-3 self-start rounded-full border border-ivory px-6 font-jost text-[10.5px] font-medium uppercase leading-none tracking-[0.2em] text-ivory! hover:bg-ivory hover:text-ink!">
            Reserve consultation
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#2E2621] px-[5vw] py-[22px] font-jost text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-[#8C7F73]">
        <span>© {new Date().getFullYear()} Skins By Srishti</span>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-[22px] gap-y-1.5">
          {[["/v2/privacy-policy", "Privacy policy"], ["/v2/terms-of-use", "Terms of use"], ["/v2/refund-policy", "Refund policy"]].map(([href, label]) => (
            <Link key={href} href={href} className="py-1.5 text-mist! hover:text-ivory!">{label}</Link>
          ))}
        </nav>
        <span>Made with care in India</span>
      </div>
    </footer>
  );
}
