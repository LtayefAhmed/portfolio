import { en, type Dict } from "@/content/i18n/en";
import { fr } from "@/content/i18n/fr";

export const langs = ["en", "fr"] as const;
export type Lang = (typeof langs)[number];

// The French page has been reviewed: it is indexed, in the sitemap and in the hreflang links.
export const frReviewed = true;

export function getDict(lang: string): Dict {
  return lang === "fr" ? fr : en;
}

export function isLang(v: string): v is Lang {
  return (langs as readonly string[]).includes(v);
}
