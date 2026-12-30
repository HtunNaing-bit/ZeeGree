import { describe, expect, it } from "vitest";
import { calculateLandedCost, markupToMarginBps, DEFAULT_MARKUP_BPS } from "./pricing";

describe("pricing logic", () => {
  it("applies 10% markup on landed cost", () => {
    const result = calculateLandedCost({
      supplierCostMinor: 1000,
      sourceCurrency: "INR",
      inrToMmkRate: 50,
      fxBufferBps: 0,
      domesticShippingInr: 0,
      internationalShippingInr: 0,
      taxInr: 0,
      handlingMmk: 0,
      markupBps: DEFAULT_MARKUP_BPS,
    });
    expect(result.convertedSupplierCostMmk).toBe(50000);
    expect(result.landedCostMmk).toBe(50000);
    expect(result.sellingPriceMmk).toBe(55000);
  });

  it("distinguishes markup from margin", () => {
    expect(markupToMarginBps(1000)).toBe(909);
  });
});
