export const HOME_TITLE = "Technical Leadership Coaching for Engineering Managers & Directors | Itay Foyerstein";
export const CASE_CTA = { label: "Bring one current case", href: "/diagnostic" } as const;
export const PUBLIC_DESCRIPTION_OVERRIDES: Record<string, string> = {
  "/problems/cto-becomes-the-bottleneck": "When every judgment, escalation and decision still routes through the CTO: the pattern, what it costs, and one way out.",
};
export function publicDescription(path: string, original: string): string {
  return PUBLIC_DESCRIPTION_OVERRIDES[path] ?? original;
}
export const languageAlternates = {
  "x-default": "/problems/product-engineering-misalignment",
  en: "/problems/product-engineering-misalignment",
  he: "/he/problems/product-engineering-misalignment",
};

/** Owner-approved engagement range (Definition of Done, 2026-12-22). */
export const COACHING_PRICE = {
  currency: "ILS", minExVat: 4500, maxExVat: 7200, minIncVat: 5310, maxIncVat: 8496,
  text: "The 12-week engagement includes six private 60-minute 1:1 sessions. The total price is ILS 4,500–7,200 before VAT (ILS 5,310–8,496 including VAT), depending on scope. Contact Itay for a proposal.",
} as const;
