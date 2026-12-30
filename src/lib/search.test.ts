import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import {
  expandQueryTerms,
  filterProducts,
  matchesQuery,
  normalizeSearchText,
  suggestBrands,
  suggestCategories,
} from "./search";

describe("product search", () => {
  it("matches English product names", () => {
    const earbuds = products.find((product) => product.slug === "wireless-bluetooth-earbuds");
    expect(earbuds).toBeDefined();
    expect(matchesQuery(earbuds!, "earbuds", "en")).toBe(true);
  });

  it("matches Myanmar keywords", () => {
    const earbuds = products.find((product) => product.slug === "wireless-bluetooth-earbuds");
    expect(matchesQuery(earbuds!, "နားကြပ်", "my")).toBe(true);
  });

  it("matches brand names", () => {
    const results = filterProducts(products, { query: "Sony" }, "en");
    expect(results.some((product) => product.brand === "Sony")).toBe(true);
  });

  it("normalizes Myanmar Unicode variants", () => {
    expect(normalizeSearchText("စျေး")).toBe("ဈေး");
  });

  it("expands reviewed catalog keyword aliases", () => {
    expect(expandQueryTerms("earbuds")).toContain("နားကြပ်");
  });

  it("tolerates a one-character English typo", () => {
    const earbuds = products.find((product) => product.slug === "wireless-bluetooth-earbuds");
    expect(matchesQuery(earbuds!, "earbds", "en")).toBe(true);
  });

  it("suggests brands and categories", () => {
    expect(suggestBrands(products, "boat").some((brand) => brand === "boAt")).toBe(true);
    expect(suggestCategories("electron", "en").some((item) => item.slug === "electronics")).toBe(
      true,
    );
  });
});

describe("product filtering", () => {
  it("filters ready stock", () => {
    const results = filterProducts(products, { readyStock: true }, "en");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((product) => product.stockStatus === "ready")).toBe(true);
  });

  it("filters local products and price", () => {
    const results = filterProducts(
      products,
      { localOnly: true, maxPrice: 30000 },
      "en",
    );
    expect(results.every((product) => product.isLocal && product.sellingPriceMmk <= 30000)).toBe(
      true,
    );
  });

  it("filters Local Mart products separately from Made in Rakhine", () => {
    const mart = filterProducts(products, { localMartOnly: true }, "en");
    const made = filterProducts(products, { localOnly: true }, "en");
    expect(mart.length).toBeGreaterThan(made.length);
    expect(made.every((product) => product.isLocal)).toBe(true);
    expect(
      mart.every(
        (product) => product.isLocal || Boolean(product.storeSlug) || product.stockStatus === "ready",
      ),
    ).toBe(true);
  });

  it("filters by origin and subcategory", () => {
    const india = filterProducts(products, { origin: "IN" }, "en");
    expect(india.every((product) => product.countryOfOrigin === "IN")).toBe(true);
    const audio = filterProducts(products, { category: "electronics", subcategory: "audio" }, "en");
    expect(audio.length).toBeGreaterThan(0);
    expect(audio.every((product) => product.subcategory === "audio")).toBe(true);
  });

  it("sorts by price ascending", () => {
    const results = filterProducts(products, { sort: "price-asc" }, "en");
    expect(results[0]?.sellingPriceMmk ?? 0).toBeLessThanOrEqual(
      results[1]?.sellingPriceMmk ?? 0,
    );
  });
});
