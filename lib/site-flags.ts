// Temporary site-wide visibility switches (Nov 2026 update). Nothing is deleted — flip a flag
// back to `true` to restore that header, footer part or homepage section exactly as it was.

export const SITE_FLAGS = {
  /** Main navigation bar on every page. */
  showHeader: false,
  /** About / Blog / Services / Magazines / Science links. When false the bar keeps only logo, Home, HIM–HER, Book Now. */
  showFullNav: false,
  /** Whole footer. When false nothing below the page content renders. */
  showFooter: false,
  /** Footer newsletter + link columns. When false only the legal strip (© and policy links) shows. */
  showFullFooter: true,
  /** Auto-appearing consultation popup (page load + every 2 minutes). */
  autoConsultationPopup: false,
  footer: {
    /** "Navigation" link column. */
    navigation: false,
    /** "Treatments" link column. */
    treatments: false,
  },
  home: {
    /** "Our Signature Therapies" image collage. */
    signatureSection: false,
    /** "Real People. Real Transformations." before/after stories. */
    transformations: false,
    /** "As Featured In" press logos. */
    pressLogos: false,
    /** "Beyond skincare into regeneration" image banner. */
    moveBanner: false,
    /** ₹500 consultation booking section. */
    consultationFee: true,
    /** Hero scroll animation frames. From ~50 onwards the capture dissolves into a full-screen syringe banner. */
    heroFrameCount: 48,
  },
} as const;

/** Consultation booking fee shown before booking (not a service price). */
export const CONSULTATION_FEE_INR = 500;
