export type Lang = "uz" | "ru" | "en" | "kaa" | "ko";
export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "uz", label: "UZ", name: "O‘zbek" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "en", label: "EN", name: "English" },
  { code: "kaa", label: "KAA", name: "Qaraqalpaq" },
  { code: "ko", label: "KO", name: "한국어" },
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
