import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingPopup from "@/components/BookingPopup";
import { CONSULTATION_FEE } from "@/lib/phonepe";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <BookingPopup fee={CONSULTATION_FEE} />
    </>
  );
}
