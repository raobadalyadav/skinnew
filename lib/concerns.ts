// Concern-led catalogue. Each signature pillar (except stem cell) lists concerns, not services.
// Cards without a linked service route to the lead form: /contact?concern=<id>&area=<area>

export interface ConcernCard {
  id: string;
  title: string;
  blurb: string;
  treatment?: string;      // secondary technology label, shown only where the spec names it
  areas?: string[];        // Area-of-Concern toggle, passed to the lead form
  serviceSlug?: string;    // links to an existing treatment detail page instead of the lead form
  imageFrom: string;       // service slug whose GIFs illustrate this card (service name is never shown)
  // "Treatment starts from ₹X": read live from a DB service (6-session variant unless sessions is omitted).
  // Concerns without a confirmed price show no price line at all — never a placeholder.
  priceFrom?: { slug: string; sessions?: number };
  priceText?: string;      // fixed programme price, displayed exactly as given
  bestSeller?: boolean;
}

const HIFU_AREAS = ["Arms", "Back Fat", "Abdomen", "Thighs"];

export const CONCERNS: Record<string, ConcernCard[]> = {
  face: [
    {
      id: "acne",
      imageFrom: "carbon-facial-laser-therapy",
      title: "Acne — All Types",
      blurb: "Active breakouts, oily and congested skin, clogged pores.",
      treatment: "Carbon Facial Laser (CFL)",
      serviceSlug: "carbon-facial-laser-therapy",
      priceFrom: { slug: "carbon-facial-laser-therapy", sessions: 6 },
    },
    { id: "pigmentation", imageFrom: "carbon-facial-laser-therapy", title: "Pigmentation", blurb: "Dark spots, melasma, sun damage and uneven tone." },
    { id: "acne-scars", imageFrom: "mnrf-prp-face", title: "Acne Scars", blurb: "Pitted, rolling and textural scarring left behind by acne." },
  ],
  hair: [
    { id: "hair-loss", imageFrom: "gfc-therapy-hair", title: "Hair Loss", blurb: "Excessive hair fall, thinning and a widening part." },
    { id: "hair-growth", imageFrom: "mnrf-gfc-hair", title: "Hair Growth", blurb: "Low density, slow growth and weak roots." },
    { id: "hair-loss-growth", imageFrom: "gfc-mnrf-amino-acids-hair", title: "Hair Loss + Hair Growth", blurb: "Stop the fall and rebuild density in one plan." },
  ],
  skin: [
    {
      id: "hifu-fat-loss",
      imageFrom: "hifu-body",
      title: "HIFU — Non-Invasive Fat Loss Program",
      blurb: "Targeted fat reduction and tightening for stubborn areas.",
      areas: HIFU_AREAS,
      priceFrom: { slug: "hifu-body", sessions: 6 },
    },
    {
      id: "pigmented-areas",
      imageFrom: "carbon-facial-laser-body",
      title: "Treatment for Pigmented Areas",
      blurb: "Even out darkened skin on the body.",
      areas: ["Dark Neck", "Dark Underarms", "Dark Pubic Area", "Dark Back"],
    },
    { id: "stretch-marks", imageFrom: "hifu-body", title: "Stretch Marks", blurb: "Customised plan for all body parts." },
  ],
  "fat-loss": [
    {
      id: "inch-loss",
      imageFrom: "hifu-body",
      title: "Fat Loss (Inch Loss) Program",
      blurb: "Inch loss on the areas that matter to you.",
      areas: HIFU_AREAS,
      priceFrom: { slug: "hifu-body", sessions: 6 },
    },
    {
      id: "weight-loss",
      imageFrom: "cocktail-therapy-stem-cell",
      title: "Weight Loss Program",
      blurb: "Metabolic support with Cocktail Therapy.",
      priceFrom: { slug: "cocktail-therapy-stem-cell" },
    },
    {
      id: "reversal-of-symptoms",
      imageFrom: "vegan-stem-cell-placenta-iv-drip",
      title: "Reversal of All Symptoms Program",
      blurb: "Vegan Stem Cell — customised plan.",
      bestSeller: true,
    },
    {
      id: "reversal-fat-loss",
      imageFrom: "iv-drip-fat-loss",
      title: "Reversal of Symptoms + Fat Loss",
      blurb: "Vegan Stem Cell with a 6-session fat-loss course.",
      priceText: "₹12 Lakh + 6 Sessions of Fat-Loss",
      bestSeller: true,
    },
  ],
};

export function findConcern(id: string | null): ConcernCard | undefined {
  if (!id) return undefined;
  return Object.values(CONCERNS).flat().find((c) => c.id === id);
}
