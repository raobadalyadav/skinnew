// v2 design presentation for each concern in lib/concerns.ts (ids match CONCERNS).
// Copy and imagery come from the design export's treatments.html.

export type V2Group = "skin" | "hair" | "body" | "wellness" | "pigmented";

export interface V2ConcernMeta {
  group: V2Group;
  image: string;
  tone: "t1" | "t2" | "t3" | "t4";
  name: string;          // display name in the design's casing
  sub?: string;          // small line under the name
  blurb: string;
}

export const V2_GROUPS: { id: V2Group | "all"; label: string }[] = [
  { id: "all", label: "All concerns" },
  { id: "skin", label: "Skin" },
  { id: "hair", label: "Hair" },
  { id: "body", label: "Body" },
  { id: "wellness", label: "Wellness & health reversal" },
  { id: "pigmented", label: "Pigmented areas" },
];

// Ordered as the design numbers them (01–13)
export const V2_CONCERNS: Record<string, V2ConcernMeta> = {
  acne: { group: "skin", image: "/v2/images/home-05.jpg", tone: "t1", name: "Acne", sub: "All types", blurb: "Clearer, calmer, healthier skin with personalised protocols." },
  pigmentation: { group: "skin", image: "/v2/images/home-07.jpg", tone: "t4", name: "Pigmentation (Face)", blurb: "Even skin tone and a radiant complexion — melasma, sun damage, dark spots." },
  "acne-scars": { group: "skin", image: "/v2/images/home-02.jpg", tone: "t1", name: "Acne scars", blurb: "Smoother skin with advanced regenerative protocols." },
  "hifu-fat-loss": { group: "body", image: "/v2/images/home-06.jpg", tone: "t2", name: "HIFU", sub: "Non-invasive fat loss program", blurb: "Visible toning and sculpting without surgery." },
  "pigmented-areas": { group: "pigmented", image: "/v2/images/founder-26.jpg", tone: "t2", name: "Pigmentation (Body)", blurb: "Dark neck, underarms, pubic area, dark back and more." },
  "stretch-marks": { group: "body", image: "/v2/images/home-11.jpg", tone: "t1", name: "Stretch marks healing program", blurb: "Smoother, stronger, more even skin." },
  "hair-loss": { group: "hair", image: "/v2/images/home-04.jpg", tone: "t4", name: "Hair loss", blurb: "Reduce hair fall and strengthen from the root." },
  "hair-growth": { group: "hair", image: "/v2/images/home-03.jpg", tone: "t3", name: "Hair growth", blurb: "Thicker, fuller, healthier hair with regenerative science." },
  "hair-loss-growth": { group: "hair", image: "/v2/images/treatments-13.jpg", tone: "t3", name: "Hair loss + hair growth", blurb: "A complete program to stop hair loss and stimulate hair growth." },
  "inch-loss": { group: "body", image: "/v2/images/founder-25.jpg", tone: "t4", name: "Fat loss (inch loss) program", blurb: "Sculpted, toned and more confident you." },
  "weight-loss": { group: "wellness", image: "/v2/images/home-00.jpg", tone: "t2", name: "Weight loss program", blurb: "A holistic, science-backed approach for sustainable results." },
  "reversal-of-symptoms": { group: "wellness", image: "/v2/images/book-16.jpg", tone: "t4", name: "Reversal of all symptoms program", sub: "PCOD, diabetes, thyroid, cholesterol, NAFLD", blurb: "Support for PCOD, diabetes, thyroid, cholesterol, NAFLD and more." },
  "reversal-fat-loss": { group: "wellness", image: "/v2/images/home-06.jpg", tone: "t3", name: "Reversal of symptoms + fat loss", blurb: "A complete transformation program to reverse symptoms and achieve sustainable fat loss." },
};
