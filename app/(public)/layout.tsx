import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingPopup from "@/components/BookingPopup";
import NoHeaderOffset from "@/components/NoHeaderOffset";
import { SITE_FLAGS } from "@/lib/site-flags";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {SITE_FLAGS.showHeader && <Navbar />}
      {SITE_FLAGS.showHeader ? children : <NoHeaderOffset>{children}</NoHeaderOffset>}
      {SITE_FLAGS.showFooter && <Footer legalOnly={!SITE_FLAGS.showFullFooter} />}
      {SITE_FLAGS.autoConsultationPopup && <BookingPopup />}
    </>
  );
}
