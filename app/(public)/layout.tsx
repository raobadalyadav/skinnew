import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingPopup from "@/components/BookingPopup";
import { SITE_FLAGS } from "@/lib/site-flags";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {SITE_FLAGS.showHeader && <Navbar />}
      {children}
      <Footer legalOnly={!SITE_FLAGS.showFullFooter} />
      <BookingPopup />
    </>
  );
}
