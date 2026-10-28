// Pure (client-safe) blog topic data — no DB imports, so client components can use it.

export type BlogTopic = "skin" | "regen" | "hairbody" | "home" | "guides";
export const TOPIC_LABEL: Record<BlogTopic, string> = {
  skin: "Skin", regen: "Regenerative & IV", hairbody: "Hair & body", home: "At-home care", guides: "Guides",
};
const RULES: [BlogTopic, RegExp][] = [
  ["regen", /stem cell|iv drip|iv therapy|glutathione|regenerative|placenta|pcos|gut health/i],
  ["hairbody", /hair|prp|body contour|fat|inch loss|weight|wedding/i],
  ["home", /at[- ]home|home vs|living room|clinic[- ]grade/i],
  ["skin", /skin|acne|pigment|hifu|laser|pollution|polynucleotide|ageing|aging|face/i],
];
export const topicFor = (title: string): BlogTopic => RULES.find(([, re]) => re.test(title))?.[0] ?? "guides";

export interface V2Post {
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  coverImageAlt?: string;
  date: string;
  topic: BlogTopic;
}
