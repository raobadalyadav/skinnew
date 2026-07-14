import React from "react";
import BookConsultation from "@/components/BookConsultation";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Contact Us | Skins By Srishti",
  description: "Get in touch with Skins By Srishti for personalized aesthetic consultations and support.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary/20">
      
      {/* ── Page Hero ── */}
      <section className="relative z-10 pt-32 pb-16 md:pt-48 md:pb-24 border-b border-border/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            <div>
              <span className="inline-block text-[10px] tracking-[0.25em] uppercase font-bold text-primary mb-6">
                Connect With Us
              </span>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-[6rem] text-foreground leading-[1] tracking-tight mb-6">
                Get in Touch.
              </h1>
              <p className="text-muted-foreground text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] max-w-2xl leading-[1.8]">
                We are here to assist you with your personalized wellness journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-8 md:text-right">
              <div className="flex flex-col md:items-end gap-2 text-sm text-muted-foreground">
                <span className="text-[9px] uppercase tracking-widest font-bold text-foreground">Email</span>
                <a href="mailto:info@skinsbysrishti.com" className="hover:text-primary transition-colors">info@skinsbysrishti.com</a>
              </div>
              <div className="flex flex-col md:items-end gap-2 text-sm text-muted-foreground">
                <span className="text-[9px] uppercase tracking-widest font-bold text-foreground">Phone</span>
                <a href="tel:+919773579126" className="hover:text-primary transition-colors">+91 97735 79126</a>
              </div>
              <div className="flex flex-col md:items-end gap-2 text-sm text-muted-foreground">
                <span className="text-[9px] uppercase tracking-widest font-bold text-foreground">Clinic</span>
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* ── Form Section ── */}
      <BookConsultation />

    </main>
  );
}
