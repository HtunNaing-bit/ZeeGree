import { describe, expect, it } from "vitest";
import { estimateGroupedShippingMmk, fulfillmentGroup } from "./fulfillment";

describe("fulfillment grouping", () => {
  it("separates Local Mart, Ready Stock, and India pre-order", () => {
    expect(
      fulfillmentGroup({
        isLocal: true,
        storeSlug: "sittwe-weaves",
        stockStatus: "ready",
        countryOfOrigin: "MM",
      }),
    ).toBe("local-mart");
    expect(
      fulfillmentGroup({
        isLocal: false,
        stockStatus: "ready",
        countryOfOrigin: "IN",
      }),
    ).toBe("ready-stock");
    expect(
      fulfillmentGroup({
        isLocal: false,
        stockStatus: "preorder",
        countryOfOrigin: "IN",
      }),
    ).toBe("india-preorder");
  });

  it("charges shipping per fulfillment group", () => {
    const fees = estimateGroupedShippingMmk({
      groups: ["local-mart", "india-preorder"],
    });
    expect(fees).toHaveLength(2);
    expect(fees.reduce((sum, fee) => sum + fee.shippingMmk, 0)).toBe(9500);
  });
});
