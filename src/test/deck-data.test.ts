import { describe, expect, it } from "vitest";
import { LANGS, translations } from "@/i18n/translations";
import { AUTHOR, corporateSources, growth, sourceUrls } from "@/components/deck/data";

describe("Presentation requirements", () => {
  it("uses all six user-supplied annual growth values", () => {
    expect(growth).toEqual([
      { y: "2020", v: 1.0 }, { y: "2021", v: 2.8 }, { y: "2022", v: 5.9 },
      { y: "2023", v: 11.2 }, { y: "2024", v: 16.5 }, { y: "2025", v: 22.7 },
    ]);
  });
  it("uses the local official source for the Central Asia comparison", () => {
    expect(sourceUrls[8]).toBe("https://stat.uz");
  });
  it("contains sixteen slides in every supported language", () => {
    for (const { code } of LANGS) expect(translations[code].slides).toHaveLength(16);
  });
  it("keeps the five language codes in the requested order", () => {
    expect(LANGS.map((l) => l.code)).toEqual(["uz", "ru", "en", "kaa", "ko"]);
  });
  it("uses 22.7 trillion for the 2025 turnover", () => {
    expect(growth.find((v) => v.y === "2025")?.v).toBe(22.7);
    const expected = { uz: "22,7", ru: "22,7", en: "22.7", kaa: "22,7", ko: "22조 7,000억 숨" };
    for (const { code } of LANGS) expect(translations[code].slides[1]?.chartTitle).toContain(expected[code]);
  });
  it("uses the supplied turnover tax rate", () => {
    for (const { code } of LANGS) expect(translations[code].slides[6]?.cards[0]?.value).toBe("4%");
  });
  it("uses the supplied corporate income tax rate", () => {
    for (const { code } of LANGS) expect(translations[code].slides[6]?.cards[1]?.value).toBe("15%");
  });
  it("omits source links on cover, SWOT and author slides", () => {
    for (const index of [0, 9, 15]) expect(sourceUrls[index]).toBeNull();
    expect(sourceUrls.filter(Boolean)).toHaveLength(13);
  });
  it("provides the three corporate primary sources", () => {
    expect(corporateSources.map((s) => s.url)).toEqual(["https://aboutcoupang.com", "https://navercorp.com", "https://kakaocorp.com"]);
  });
  it("uses the supplied author and contact destinations", () => {
    expect(AUTHOR).toEqual({ name: "Azizbek Yuliboev", phone: "+998 94 613 98 19", phoneUrl: "tel:+998946139819", email: "aziz.yuliboev.1999@mail.ru", emailUrl: "mailto:aziz.yuliboev.1999@mail.ru" });
    for (const { code } of LANGS) expect(translations[code].slides[15]?.title).toBe("Azizbek Yuliboev");
  });
});