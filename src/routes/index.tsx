import { createFileRoute } from "@tanstack/react-router";
import { LANGS, type Lang } from "@/i18n/types";
import { Deck } from "@/components/deck/Deck";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    slide: Number.isFinite(Number(search["slide"])) ? Math.max(1, Math.min(15, Math.trunc(Number(search["slide"])))) : 1,
    lang: LANGS.some((l) => l.code === search["lang"]) ? search["lang"] as Lang : "uz" as Lang,
    print: search["print"] === true || search["print"] === "true",
  }),
  head: () => ({
    meta: [
      { title: "UZ E-commerce 2020–2030" },
      { name: "description", content: "Uzbekistan e-commerce 2020–2030: market, logistics, fintech, regulation and Korean tech solutions — in UZ, RU, EN, KAA, KO." },
      { property: "og:title", content: "Uzbekistan E-commerce 2020–2030" },
      { property: "og:description", content: "Interactive 15-slide presentation in 5 languages with market analysis, sources and PDF printing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});
