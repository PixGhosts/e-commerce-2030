import { createFileRoute } from "@tanstack/react-router";
import { Deck } from "@/components/deck/Deck";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "O‘zbekiston e-commerce 2020–2030 — interaktiv taqdimot" },
      { name: "description", content: "Uzbekistan e-commerce 2020–2030: market, logistics, fintech, regulation and Korean tech solutions — in UZ, RU, EN, KAA, KO." },
      { property: "og:title", content: "Uzbekistan E-commerce 2020–2030" },
      { property: "og:description", content: "Interactive 14-slide presentation in 5 languages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});
