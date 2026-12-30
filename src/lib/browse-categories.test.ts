import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import {
  browseProductSlugs,
  browseResultsHref,
  getBrowseCategory,
  homeBrowseCategories,
  matchesBrowse,
} from "@/data/browse-categories";
import { filterProducts } from "@/lib/search";

describe("browse categories", () => {
  it("keeps the homepage discovery list to fourteen destinations", () => {
    expect(homeBrowseCategories).toHaveLength(14);
    expect(homeBrowseCategories.map((item) => item.slug)).toEqual([
      "for-you",
      "mobiles",
      "electronics",
      "fashion",
      "beauty",
      "home",
      "appliances",
      "shoes",
      "bags",
      "kids",
      "grocery",
      "sports",
      "tools",
      "local-mart",
    ]);
  });

  it("maps mobiles to the published smartphone and accessories only", () => {
    const results = filterProducts(products, { browse: "mobiles" }, "en");
    expect(results.some((product) => product.slug === "android-smartphone-128gb")).toBe(true);
    expect(results.some((product) => product.slug === "usb-c-fast-charger-33w")).toBe(true);
    expect(results.every((product) => matchesBrowse(product, "mobiles"))).toBe(true);
  });

  it("returns only matching product types", () => {
    const earbuds = filterProducts(
      products,
      { browse: "electronics", type: "earbuds" },
      "en",
    );
    expect(earbuds.map((product) => product.slug)).toEqual(["wireless-bluetooth-earbuds"]);
  });

  it("does not invent empty product types", () => {
    const electronics = getBrowseCategory("electronics");
    const typeSlugs = electronics?.groups.flatMap((group) =>
      group.types.map((item) => item.slug),
    );
    expect(typeSlugs).not.toContain("microphones");
    expect(typeSlugs).not.toContain("soundbars");
    expect(browseProductSlugs("mobiles", "smartphones")).toEqual([
      "android-smartphone-128gb",
    ]);
  });

  it("builds filtered result links", () => {
    expect(browseResultsHref("fashion", "jeans")).toBe(
      "/search?browse=fashion&type=jeans",
    );
  });
});
