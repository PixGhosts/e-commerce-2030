export type Lang = "uz" | "ru" | "en" | "kaa" | "ko";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
  { code: "kaa", label: "KAA" },
  { code: "ko", label: "KO" },
];
export type Card = {
  value?: string;
  title: string;
  text?: string;
  items?: string[];
  from?: string;
  to?: string;
};
export type Slide = {
  kicker: string;
  title: string;
  subtitle?: string;
  cta?: string;
  cta2?: string;
  chartTitle?: string;
  chain?: string[];
  table?: { headers: string[]; rows: string[][] };
  conclusion?: string;
  cards: Card[];
};
export type Dict = {
  ui: { prev: string; next: string; fullscreen: string; pdf: string; korea: string; uzbekistan: string; years: string };
  slides: Slide[];
};
