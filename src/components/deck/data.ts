import type { Lang } from "@/i18n/types";

export const DECK_TITLE = "UZ E-commerce 2020–2030";
export const growth = [{ y: "2020", v: 1.0 }, { y: "2021", v: 2.8 }, { y: "2022", v: 5.9 }, { y: "2023", v: 11.2 }, { y: "2024", v: 16.5 }, { y: "2025", v: 22.7 }];
// Intermediate-year values supplied in the global corrections brief.
export const forecast = [{ y: "2025", v: 1.8, l: "$1.8" }, { y: "2027", v: 2.2, l: "$1.8–2.2" }, { y: "2030", v: 2.5, l: "$2.5+" }];
export const sourceUrls: (string | null)[] = [
  null,
  "https://napp.uz/ru/pages/elektron-tijorat",
  "https://cbu.uz/ru/payment-systems/",
  "https://napp.uz/ru/news/register-of-electronic-commerce-operators",
  "https://napp.uz/ru/pages/elektron-tijorat",
  "https://cbu.uz/ru/payment-systems/",
  "https://lex.uz",
  "https://stat.uz",
  "https://stat.uz",
  null,
  "https://stat.uz",
  "https://lex.uz",
  "https://aboutcoupang.com",
  "https://it-park.uz",
  "https://napp.uz/ru/pages/elektron-tijorat",
  null,
];
export const corporateSources = [
  { label: "Coupang", url: "https://aboutcoupang.com" },
  { label: "Naver", url: "https://navercorp.com" },
  { label: "Kakao", url: "https://kakaocorp.com" },
];
export const AUTHOR = { name: "Azizbek Yuliboev", phone: "+998 94 613 98 19", phoneUrl: "tel:+998946139819", email: "aziz.yuliboev.1999@mail.ru", emailUrl: "mailto:aziz.yuliboev.1999@mail.ru" };
export const sourcePrefixes: Record<Lang, string> = { uz: "Manba:", ru: "Источник:", en: "Source:", kaa: "Derek:", ko: "출처:" };
export const sourceLabels: Record<Lang, string[]> = {
  "uz": [
    "",
    "Istiqbolli loyihalar milliy agentligi — elektron tijorat",
    "Statistika agentligi • Markaziy bank",
    "Istiqbolli loyihalar milliy agentligi — elektron tijorat operatorlari reyestri",
    "Istiqbolli loyihalar milliy agentligi — elektron tijoratni tartibga solish",
    "O‘zbekiston Markaziy banki — to‘lov tizimlari",
    "O‘zbekiston Soliq kodeksi (Lex.uz)",
    "Statistika agentligi (SIAT)",
    "O‘zbekiston Statistika agentligi • O‘zbekiston ILMA",
    "",
    "Statistika agentligi • Istiqbolli loyihalar milliy agentligi",
    "Lex.uz — qonunchilik milliy bazasi",
    "Coupang • Naver • Kakao",
    "IT Park Uzbekistan",
    "Istiqbolli loyihalar milliy agentligi • Lex.uz",
    ""
  ],
  "ru": [
    "",
    "НАПП Узбекистана — электронная коммерция",
    "Статагентство Узбекистана • Центральный банк",
    "НАПП Узбекистана — реестр операторов электронной коммерции",
    "НАПП Узбекистана — регулирование электронной коммерции",
    "Центральный банк Узбекистана — платёжные системы",
    "Налоговый кодекс Узбекистана (Lex.uz)",
    "Статагентство Узбекистана (SIAT)",
    "Статагентство РУз • НАПП РУз",
    "",
    "Статагентство Узбекистана • НАПП",
    "Lex.uz — национальная база законодательства",
    "Coupang • Naver • Kakao",
    "IT Park Uzbekistan",
    "НАПП Узбекистана • Lex.uz",
    ""
  ],
  "en": [
    "",
    "National Agency for Perspective Projects — e-commerce",
    "Uzbekistan Statistics Agency • Central Bank",
    "National Agency for Perspective Projects — e-commerce operator register",
    "National Agency for Perspective Projects — e-commerce regulation",
    "Central Bank of Uzbekistan — payment systems",
    "Uzbekistan Tax Code (Lex.uz)",
    "Uzbekistan Statistics Agency (SIAT)",
    "Uzbekistan Statistics Agency • Uzbekistan NAPP",
    "",
    "Uzbekistan Statistics Agency • National Agency for Perspective Projects",
    "Lex.uz — national legislation database",
    "Coupang • Naver • Kakao",
    "IT Park Uzbekistan",
    "National Agency for Perspective Projects • Lex.uz",
    ""
  ],
  "kaa": [
    "",
    "Perspektivalı joybarlar milliy agentligi — elektron sawda",
    "Ózbekstan Statistika agentligi • Oraylıq bank",
    "Perspektivalı joybarlar milliy agentligi — elektron sawda operatorları dizimi",
    "Perspektivalı joybarlar milliy agentligi — elektron sawdanı tártipke salıw",
    "Ózbekstan Oraylıq banki — tólem sistemaları",
    "Ózbekstan Salıq kodeksi (Lex.uz)",
    "Ózbekstan Statistika agentligi (SIAT)",
    "Ózbekstan Statistika agentligi • Ózbekstan PJMA",
    "",
    "Ózbekstan Statistika agentligi • Perspektivalı joybarlar milliy agentligi",
    "Lex.uz — milliy nızamshılıq bazası",
    "Coupang • Naver • Kakao",
    "IT Park Uzbekistan",
    "Perspektivalı joybarlar milliy agentligi • Lex.uz",
    ""
  ],
  "ko": [
    "",
    "우즈베키스탄 국가유망사업청 — 이커머스",
    "우즈베키스탄 통계청 • 중앙은행",
    "우즈베키스탄 국가유망사업청 — 이커머스 운영사업자 등록부",
    "우즈베키스탄 국가유망사업청 — 이커머스 규제",
    "우즈베키스탄 중앙은행 — 결제 시스템",
    "우즈베키스탄 세법 (Lex.uz)",
    "우즈베키스탄 통계청 (SIAT)",
    "우즈베키스탄 통계청 • 국가유망사업청",
    "",
    "우즈베키스탄 통계청 • 국가유망사업청",
    "Lex.uz — 국가 법령 데이터베이스",
    "Coupang • Naver • Kakao",
    "IT Park Uzbekistan",
    "우즈베키스탄 국가유망사업청 • Lex.uz",
    ""
  ]
};
