import { describe, expect, it } from "vitest";
import { discountPercent, formatMmk, percentOf } from "./money";

describe("currency formatting", () => {
  it("formats MMK in English and Myanmar", () => {
    expect(formatMmk(45000, "en")).toBe("45,000 MMK");
    expect(formatMmk(45000, "my")).toBe("45,000 ကျပ်");
  });

  it("rejects non-integer amounts", () => {
    expect(() => formatMmk(10.5, "en")).toThrow();
  });

  it("calculates integer percentages and discounts", () => {
    expect(percentOf(300000, 30)).toBe(90000);
    expect(discountPercent(55000, 45000)).toBe(18);
  });
});
