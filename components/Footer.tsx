"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, ArrowUpRight, ArrowRight, MailOpen, MessageCircle, Loader2 } from "lucide-react";
import { SITE_FLAGS } from "@/lib/site-flags";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function Footer({ legalOnly = false }: { legalOnly?: boolean } = {}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (data.success) {
        setMessage({ text: data.message, type: "success" });
        setEmail("");
      } else {
        setMessage({ text: data.message, type: "error" });
      }
    } catch (error) {
      setMessage({ text: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage({ text: "", type: "" }), 5000);
    }
  };

  return (
    <>
      <footer className={`w-full bg-background border-t border-border/40 text-foreground pb-8 px-6 md:px-16 overflow-hidden ${legalOnly ? "pt-2" : "pt-16 md:pt-24"}`}>
        <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col gap-16">

          {/* Newsletter + link columns — hidden while SITE_FLAGS.showFullFooter is false */}
          {!legalOnly && (<>
          {/* Newsletter Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border-b border-border/20 pb-16">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                Stay in the glow
              </span>
              <h2 className="font-serif text-3xl font-medium text-foreground mt-1">
                Exclusive offers & wellness insights
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                New therapies, skin tips & members-only deals — delivered monthly.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch sm:items-center w-full lg:w-auto relative">
              <div className="relative flex-1 sm:w-[350px]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent border border-border border-b-border sm:border-r-0 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                  required
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <MailOpen size={16} />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-primary text-primary-foreground font-bold uppercase tracking-widest text-[11px] px-8 py-3.5 border border-primary hover:bg-transparent hover:text-primary transition-colors flex items-center justify-center gap-3 whitespace-nowrap mt-4 sm:mt-0 disabled:opacity-50"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <>Subscribe <span>›</span></>}
              </button>

              {/* Message Toast inside footer */}
              {message.text && (
                <div className={`absolute -bottom-8 left-0 text-xs font-medium ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                  {message.text}
                </div>
              )}
            </form>
          </div>

          {/* Main Links Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

            {/* Column 1: Brand & Socials */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <Link href="/" className="flex items-center gap-4 group w-fit">
                <Image src="/logo.png" alt="Logo" width={200} height={200} style={{ width: "auto" }} />
              </Link>

              <div className="space-y-4 text-sm text-muted-foreground leading-[1.8] max-w-sm">
                <p>
                  Advanced regenerative aesthetics and wellness — rooted in science, delivered with precision.
                </p>
                <p className="font-serif italic text-xs text-foreground/70">
                  “Timeless beauty begins with wellness.”
                </p>
              </div>

              <div className="flex gap-3">
                {[
                  { icon: FaInstagram, href: "https://www.instagram.com/skinsbysrishti/" },
                  { icon: FaLinkedin, href: "https://www.linkedin.com/company/skins-by-srishti/" },
                  { icon: FaYoutube, href: "https://www.youtube.com/@SkinsbySrishti" },
                ].map((social, i) => (
                  <Link
                    key={i}
                    href={social.href}
                    className="w-10 h-10 flex items-center justify-center border border-border/60 text-muted-foreground hover:text-primary hover:border-primary transition-all rounded-sm"
                  >
                    <social.icon size={16} />
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 2: Navigation */}
            {SITE_FLAGS.footer.navigation && (
            <div className="lg:col-span-2 lg:col-start-5">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-foreground mb-8">
                Navigation
              </h3>
              <ul className="flex flex-col gap-4">
                {[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: "About Srishti", href: "/about" },
                  { name: "Magazines", href: "/magazines" },
                  { name: "Clinical Science", href: "/science" },
                  { name: "Blogs", href: "/blog" },
                  { name: "Professional Journey", href: "/professional-journey" },
                  { name: "Her Journey", href: "/founder" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            )}

            {/* Column 3: Treatments */}
            {SITE_FLAGS.footer.treatments && (
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-foreground mb-8">
                Treatments
              </h3>
              <ul className="flex flex-col gap-4">
                {[
                  { name: "Stem Cell IV Drips", href: "/services/stem-cell-iv-drips" },
                  { name: "Face Treatments", href: "/services/face" },
                  { name: "Body Treatments", href: "/services/skin" },
                  { name: "Hair Treatments", href: "/services/hair" },
                  { name: "Non-Invasive Fat Loss", href: "/services/fat-loss" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            )}

            {/* Column 4: Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-foreground mb-8">
                Get in Touch
              </h3>

              <div className="flex flex-col gap-8 text-sm text-muted-foreground">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-sm border border-border/60 flex items-center justify-center shrink-0 text-muted-foreground mt-0.5">
                    <Phone size={14} />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-[0.15em] text-[9px] text-foreground mb-1.5 opacity-80">Call / WhatsApp</p>
                    <a href="tel:+919773579126" className="hover:text-primary transition-colors block leading-none">+91 97735 79126</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-sm border border-border/60 flex items-center justify-center shrink-0 text-muted-foreground mt-0.5">
                    <Mail size={14} />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-[0.15em] text-[9px] text-foreground mb-1.5 opacity-80">Email</p>
                    <a href="mailto:info@skinsbysrishti.com" className="block hover:text-primary transition-colors mb-1.5 leading-none">info@skinsbysrishti.com</a>
                    <a href="mailto:service@skinsbysrishti.com" className="block hover:text-primary transition-colors leading-none">service@skinsbysrishti.com</a>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 border border-border/60 hover:border-primary text-foreground hover:text-primary px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest transition-all w-full sm:w-auto justify-between group"
                  >
                    Reserve Consultation
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          </>)}

          {/* Bottom Bar */}
          <div className={`flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] tracking-wider text-muted-foreground pb-4 ${legalOnly ? "pt-6" : "border-t border-border/20 pt-8 mt-4"}`}>
            <p className="order-2 md:order-1 text-center md:text-left">
              &copy; 2026 Skins By Srishti. All rights reserved.
            </p>
            <div className="order-1 md:order-2 flex flex-wrap justify-center gap-x-8 gap-y-4">
              <Link href="/pages/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/pages/terms-of-use" className="hover:text-primary transition-colors">Terms of Use</Link>
              <Link href="/pages/refund-policy" className="hover:text-primary transition-colors">Refund Policy</Link>
            </div>
            {!legalOnly && (
              <p className="order-3 flex items-center gap-2">
                Made with <span className="text-destructive text-sm">♥</span> in India
              </p>
            )}
          </div>
        </div>

        {/* Fixed floating WhatsApp button */}
        <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[9999]">
          <Link
            href="https://wa.me/919773579126?text=Hi Srishti! I'd like to book a consultation at Skins By Srishti. Please let me know the available slots. 🙏"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary text-primary-foreground shadow-[0_10px_40px_rgba(1,64,62,0.35)] flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <FaWhatsapp size={28} />
          </Link>
        </div>
      </footer>
    </>
  );
}
