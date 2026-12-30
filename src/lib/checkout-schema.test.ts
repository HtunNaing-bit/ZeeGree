import { describe, expect, it } from "vitest";
import { addressSchema, checkoutSchema } from "./checkout-schema";

describe("checkout validation", () => {
  it("accepts a landmark-based Rakhine address", () => {
    const result = addressSchema.safeParse({
      fullName: "Demo Customer",
      phone: "09123456789",
      state: "Rakhine",
      township: "Sittwe",
      ward: "Ward 3",
      detailedAddress: "Near Myoma Market, blue gate",
      landmark: "Myoma Market",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid phone numbers", () => {
    const result = checkoutSchema.safeParse({
      customer: { fullName: "A", phone: "123", email: "" },
      address: {
        fullName: "Demo",
        phone: "09123456789",
        state: "Rakhine",
        township: "Sittwe",
        ward: "Ward 3",
        detailedAddress: "Near market",
      },
      deliveryMethod: "standard",
      paymentMethod: "arakha-pay",
      paymentPlan: "deposit",
    });
    expect(result.success).toBe(false);
  });
});
