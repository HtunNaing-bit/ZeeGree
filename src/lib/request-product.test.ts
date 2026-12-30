import { describe, expect, it } from "vitest";
import { detectMarketplace, validateRequestUrl } from "./request-product";

describe("request product URL validation", () => {
  it("accepts Amazon India, Flipkart, and Meesho HTTPS URLs", () => {
    expect(detectMarketplace("https://www.amazon.in/dp/B0DEMO")).toBe("amazon-in");
    expect(detectMarketplace("https://www.flipkart.com/item/p/itm")).toBe("flipkart");
    expect(detectMarketplace("https://www.meesho.com/s/p/demo")).toBe("meesho");
  });

  it("rejects other hosts and non-HTTPS URLs without fetching them", () => {
    expect(validateRequestUrl("https://example.com/item").ok).toBe(false);
    expect(validateRequestUrl("http://www.amazon.in/dp/B0DEMO").ok).toBe(false);
    expect(validateRequestUrl("not-a-url").ok).toBe(false);
    expect(validateRequestUrl("").ok).toBe(true);
  });
});
