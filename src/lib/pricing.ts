import { assertIntegerMmk } from "./money";

export const DEFAULT_MARKUP_BPS = 1000;
export const DEFAULT_INR_TO_MMK = 52;
export const DEFAULT_FX_BUFFER_BPS = 200;

export type PricingInput = {
  supplierCostMinor: number;
  sourceCurrency: "INR" | "MMK";
  inrToMmkRate: number;
  fxBufferBps: number;
  domesticShippingInr: number;
  internationalShippingInr: number;
  taxInr: number;
  handlingMmk: number;
  markupBps: number;
};

export type PricingBreakdown = {
  convertedSupplierCostMmk: number;
  domesticShippingMmk: number;
  internationalShippingMmk: number;
  taxMmk: number;
  handlingMmk: number;
  landedCostMmk: number;
  markupBps: number;
  markupAmountMmk: number;
  sellingPriceMmk: number;
};

function convertInrToMmk(amountInr: number, rate: number, fxBufferBps: number) {
  const bufferedRate = Math.round((rate * (10000 + fxBufferBps)) / 100);
  return Math.round((amountInr * bufferedRate) / 100);
}

export function calculateLandedCost(input: PricingInput): PricingBreakdown {
  const convertedSupplierCostMmk =
    input.sourceCurrency === "INR"
      ? convertInrToMmk(
          input.supplierCostMinor,
          input.inrToMmkRate,
          input.fxBufferBps,
        )
      : input.supplierCostMinor;

  const domesticShippingMmk =
    input.sourceCurrency === "INR"
      ? convertInrToMmk(
          input.domesticShippingInr,
          input.inrToMmkRate,
          input.fxBufferBps,
        )
      : 0;
  const internationalShippingMmk =
    input.sourceCurrency === "INR"
      ? convertInrToMmk(
          input.internationalShippingInr,
          input.inrToMmkRate,
          input.fxBufferBps,
        )
      : 0;
  const taxMmk =
    input.sourceCurrency === "INR"
      ? convertInrToMmk(input.taxInr, input.inrToMmkRate, input.fxBufferBps)
      : 0;

  const landedCostMmk =
    convertedSupplierCostMmk +
    domesticShippingMmk +
    internationalShippingMmk +
    taxMmk +
    input.handlingMmk;

  const markupAmountMmk = Math.round((landedCostMmk * input.markupBps) / 10000);
  const sellingPriceMmk = landedCostMmk + markupAmountMmk;

  return {
    convertedSupplierCostMmk: assertIntegerMmk(convertedSupplierCostMmk),
    domesticShippingMmk: assertIntegerMmk(domesticShippingMmk),
    internationalShippingMmk: assertIntegerMmk(internationalShippingMmk),
    taxMmk: assertIntegerMmk(taxMmk),
    handlingMmk: assertIntegerMmk(input.handlingMmk),
    landedCostMmk: assertIntegerMmk(landedCostMmk),
    markupBps: input.markupBps,
    markupAmountMmk: assertIntegerMmk(markupAmountMmk),
    sellingPriceMmk: assertIntegerMmk(sellingPriceMmk),
  };
}

export function markupToMarginBps(markupBps: number): number {
  return Math.round((markupBps * 10000) / (10000 + markupBps));
}

export function roundSellingPrice(amount: number, step = 100): number {
  return Math.ceil(amount / step) * step;
}
