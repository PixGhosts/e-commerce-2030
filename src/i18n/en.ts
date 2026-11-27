import type { Dict } from "./types";
export const en: Dict = {
  ui: { prev: "Back", next: "Next", fullscreen: "Fullscreen", pdf: "PDF", korea: "Korea", uzbekistan: "Uzbekistan", years: "" },
  slides: [
    { kicker: "E-commerce • 2020–2030", title: "E-commerce in Uzbekistan: from a local trend to an economic driver (2020–2030)", subtitle: "22.6x growth in 5 years • $2.5B potential by 2030 • Adopting South Korean technology (Coupang, Naver, Kakao)", cta: "Start presentation", cards: [] },
    { kicker: "Market in numbers", title: "The market in numbers: 2020–2025", chartTitle: "E-commerce turnover, trillion UZS (2025 — 22.6 trillion ≈ $1.8B)", cards: [
      { value: "22.6x", title: "Growth in 5 years", text: "From 1.0 to 22.6 trillion UZS" },
      { value: "4.6%", title: "Share of retail in Uzbekistan", text: "Vs 22% worldwide and 30%+ in Korea — 5x headroom for growth" },
      { value: "115+", title: "Digital platforms", text: "Up from 36 platforms in 2020" },
      { value: "514.9K", title: "Self-employed in e-commerce", text: "A new layer of digital entrepreneurs" },
    ] },
    { kicker: "Drivers", title: "Growth drivers", cards: [
      { value: "37+ M", title: "Demographics & mobile-first", text: "Median age ~29, internet penetration >88%, >82% of purchases made on smartphones" },
      { value: "50+ M", title: "Payment base", text: "Uzcard/Humo cards, Visa/Mastercard integration, cashless payments growing 45%+ a year" },
      { value: "40–50%", title: "BNPL installment boom", text: "Of marketplace purchases bought in installments, average order up 35–45%" },
      { value: "90%+", title: "Digital government", text: "Self-employed and SME registration in 5 minutes via my.gov.uz, >90% of public services online" },
    ] },
    { kicker: "Players", title: "The player landscape", cards: [
      { value: "70%+", title: "Uzum Market", text: ">70% of the local marketplace market, 18,000+ sellers, 800,000+ SKUs, 1,000+ pickup points in 150+ cities, GMV forecast ~$1B+ in 2026" },
      { value: "2.5–3x", title: "Wildberries & Ozon", text: "Uzbek sellers' turnover grows 2.5–3x a year, new logistics hubs and hundreds of pickup points" },
      { value: "$80–150", title: "Niche players", text: "Alif Shop, Olcha.uz, ZoodMall, Texnomart: focus on electronics and BNPL, average order $80–150" },
    ] },
    { kicker: "Logistics", title: "Logistics and bonded warehouses", chain: ["Import / Seller", "Bonded warehouse (2026–2028)", "Fulfillment", "Pickup point / Courier", "Customer"], cards: [
      { value: "1 day", title: "Speed", text: "1-day delivery in Tashkent, 2–5 days in the regions (target <24h)" },
      { value: "15–30%", title: "Bonded warehouses (2026–2028)", text: "Import without freezing 15–30% of working capital in duties and VAT until the moment of sale" },
      { value: "100K m²", title: "Warehouses", text: "Capacity cuts logistics' share of order cost from 18% to 9–11%" },
    ] },
    { kicker: "Fintech", title: "Fintech and payments", cards: [
      { value: "15+ M", title: "Payme, Click, Uzum Bank", text: "Users, one-click payment conversion 85%+" },
      { value: "2.3x", title: "BNPL impact", text: "Average card order ~280,000 UZS, installment order ~650,000+ UZS" },
      { value: "100%", title: "Fiscalization", text: "Integration with online cash registers (Soliq) and digital receipts" },
      { value: "55%+", title: "Prepayment", text: "Up from 15% (2020) to 55%+ (2025–2026), cutting non-pickups by 18%" },
    ] },
    { kicker: "Regulation", title: "Regulation and taxes in 2026", subtitle: "The Law «On E-commerce» and the Tax Code (from January 1, 2026)", cards: [
      { value: "4%", title: "Turnover tax", text: "For e-commerce entities" },
      { value: "15%", title: "Corporate income tax", text: "Base rate" },
      { value: "12%", title: "Non-resident VAT", text: "100% tax registration of non-residents, VAT paid by foreign marketplaces" },
      { value: "API", title: "Asl Belgisi", text: "Remote control of product labeling via platform APIs" },
    ] },
    { kicker: "Traditional trade", title: "Digitizing traditional trade", cards: [
      { value: "95.4%", title: "Offline retail", text: "Of retail is still offline and in bazaars — a huge growth reserve" },
      { value: "100%", title: "E-bozor platform", text: "Market stall rent and fees moved to a cashless online format" },
      { value: "25,000+", title: "Omnichannel", text: "Outlets from Abu-Sakhiy, Urikzor and Malika markets joined marketplaces, revenue +30–60%" },
    ] },
    { kicker: "Central Asia", title: "Comparison with Central Asian countries", table: { headers: ["Country", "Population", "Market", "Retail share", "CAGR / leaders"], rows: [
      ["Uzbekistan", "37+ M", "~$1.8B (22.6T UZS)", "4.6%", ">45% • Uzum (>70%), WB, Ozon"],
      ["Kazakhstan", "20+ M", "~$8.2B", "14.3%", "~25% • Kaspi.kz (~62%), WB, Ozon"],
      ["Kyrgyzstan", "7+ M", "~$0.6–1.0B", "~3.8%", "Garment exports and re-export via WB and Ozon"],
      ["Tajikistan", "10+ M", "~$0.2B", "<2%", "Early stage"],
    ] }, conclusion: "Uzbekistan is 3–4 years behind Kazakhstan but has 1.85x the population — twice the market potential", cards: [] },
    { kicker: "SWOT", title: "Market SWOT analysis", cards: [
      { title: "Strengths", items: ["37+ M consumers", "Uzum ecosystem (>70% share)", ">50 M Uzcard/Humo cards", "514.9K self-employed"] },
      { title: "Weaknesses", items: ["4.6% share of retail", ">65% of orders in Tashkent", "Shortage of 15,000+ IT/e-commerce specialists", "45% cash payments in the regions"] },
      { title: "Opportunities", items: ["5x share growth to 22%", "Textile/agro exports to the CIS (150+ M audience)", "Bonded warehouses (2026–2028)", "E-grocery/e-pharma growing 60%+ a year"] },
      { title: "Threats", items: ["Expansion of global giants (Ozon, WB, Temu)", "Rising commissions (15–25%) and logistics costs", "Tighter tax and labeling control from 2026"] },
    ] },
    { kicker: "Opportunities", title: "Promising business directions", cards: [
      { value: "$3+ B", title: "Cross-border exports from Uzbekistan", text: "Textile potential, dried fruit on Ozon/WB/Kaspi" },
      { value: "300,000+ m²", title: "Regional fulfillment", text: "Warehouse shortage in the regions, payback in 18–24 months" },
      { value: "$3–5 B", title: "B2B e-commerce", text: "Wholesale purchasing for 100,000+ stores and HoReCa" },
      { value: "70–100%", title: "E-grocery & E-pharma", text: "Share <1.5%, growing 70–100% a year" },
      { value: "18,000+", title: "B2B services & analytics", text: "For marketplace sellers" },
      { value: "3", title: "Bonded hubs", text: "Between China, Central Asia and the CIS" },
    ] },
    { kicker: "Forecast", title: "Macro forecast to 2030", chartTitle: "Market size, $B (2027 — KPMG estimate: $1.76–2.16B, CAGR 41.4–47.4%)", cards: [
      { value: "$2.5+ B", title: "Market by 2030", text: "" },
      { value: "9–11%", title: "Share of retail", text: "" },
      { value: "$300 M", title: "Infrastructure investment", text: "" },
      { value: "7,500+", title: "New jobs", text: "" },
    ] },
    { kicker: "My solution", title: "My solution: adapting South Korea's leading technologies", subtitle: "30%+ e-commerce share in Korea vs 4.6% in Uzbekistan", cards: [
      { title: "Coupang — AI logistics & Rocket Delivery", from: "100+ fulfillment centers and 99% of orders in <24h thanks to AI inventory forecasting", to: "Regional micro-hubs and ML demand forecasting will cut regional delivery from 3–5 days to 24h and costs by 20–25%" },
      { title: "Naver — Smart Store, AI search & Live Commerce", from: "600,000+ SME stores, Shopping Live conversion 8–12% (3–4x higher than regular listings)", to: "Storefronts for 514.9K self-employed and factories, NLP search in UZ/RU and live-stream sales will lift conversion by 30–35%" },
      { title: "Kakao — Social Commerce & One-Click FinTech", from: "25+ M KakaoTalk Gift users, turnover >$3.5B a year", to: "Gifts and goods sent to a contact without an address and one-click payment via Uzcard, Humo, Payme, Click will raise retention by 25–30%" },
    ] },
    { kicker: "IT strategy", title: "How to grow an IT business and monetize the e-commerce ecosystem", cards: [
      { value: "60–70%", title: "SaaS product model & AI modules", text: "From one-off development to cloud subscriptions (OMS, analytics, AI content): margins from 20% to 60–70%, 10x lower entry barrier for SMEs" },
      { value: "35–45%", title: "Fintech & RegTech integrations (B2B2C)", text: "Built-in BNPL (average order +35–45%) + automation of Asl Belgisi, Soliq fiscalization and 2026 taxes (4% turnover / 15% profit)" },
      { value: "80+ M", title: "Exporting IT products to Central Asia", text: "IT Park benefits (0% corporate taxes, 7.5% personal income tax) to scale platforms across Central Asia and help reach a $2.5B+ market by 2030" },
    ] },
    { kicker: "Conclusion • 2026–2030", title: "Key takeaway: Uzbekistan is the point of multiplied e-commerce growth in Central Asia", conclusion: "The future of Central Asian e-commerce is being built in Uzbekistan today — the winners will be those who combine the speed of technology with a deep understanding of the local market", cta: "Back to start", cta2: "Download PDF report", cards: [
      { value: "5x", title: "5x growth potential", text: "Moving from a 4.6% to a 15–22% share of retail and reaching $2.5B+ by 2030 in the region's largest consumer market (37+ M people)" },
      { value: "AI", title: "Technology leap", text: "Combining local fintech and IT Park benefits with Korean standards of AI logistics (Coupang), Live Commerce (Naver) and Social FinTech (Kakao)" },
      { value: "2026–2028", title: "Window of opportunity 2026–2028", text: "The next 2–3 years will define the new leaders in regional fulfillment, B2B platforms and cross-border exports" },
    ] },
  ],
};
