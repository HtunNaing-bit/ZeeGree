import { describe, expect, it } from "vitest";
import { calculateCartTotals, lineTotal, updateQuantity } from "./cart-math";

describe("cart calculations", () => {
  it("sums selected lines only", () => {
    const totals = calculateCartTotals({
      lines: [
        { unitPriceMmk: 45000, quantity: 2, selected: true },
        { unitPriceMmk: 18000, quantity: 1, selected: false },
      ],
      shippingMmk: 2500,
      discountMmk: 5000,
    });
    expect(totals.subtotalMmk).toBe(90000);
    expect(totals.discountMmk).toBe(5000);
    expect(totals.totalMmk).toBe(87500);
    expect(totals.selectedCount).toBe(2);
  });

  it("updates quantity within bounds", () => {
    expect(updateQuantity(2, 0, 5)).toBe(1);
    expect(updateQuantity(2, 9, 5)).toBe(5);
    expect(updateQuantity(2, 3, 5)).toBe(3);
  });

  it("calculates line totals with integers", () => {
    expect(lineTotal(14500, 3)).toBe(43500);
  });
});
