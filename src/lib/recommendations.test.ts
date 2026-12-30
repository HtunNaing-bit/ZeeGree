import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { recommendForYou } from "@/lib/recommendations";

describe("for you recommendations", () => {
  it("builds a first-visit mix without claiming personal history", () => {
    const model = recommendForYou({
      recentProductIds: [],
      wishlistIds: [],
      visitedCategorySlugs: [],
    });
    expect(model.returning).toBe(false);
    expect(model.categories.length).toBeGreaterThan(0);
    expect(model.popular.length).toBeGreaterThan(0);
    expect(model.localPicks.every((product) => product.isLocal || Boolean(product.storeSlug))).toBe(true);
    const ids = [
      ...model.popular,
      ...model.interests,
      ...model.readyStock,
      ...model.localPicks,
      ...model.arrivals,
    ].map((product) => product.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("uses recent products and skips unavailable items", () => {
    const recent = products.find((product) => product.slug === "studio-over-ear-headphones");
    expect(recent).toBeTruthy();
    const model = recommendForYou({
      recentProductIds: [recent!.id],
      wishlistIds: [],
      visitedCategorySlugs: ["electronics"],
    });
    expect(model.returning).toBe(true);
    expect(model.recentlyViewed[0]?.id).toBe(recent!.id);
    expect(model.continueShopping.length).toBeGreaterThan(0);
    expect(model.continueShopping.every((product) => product.id !== recent!.id)).toBe(true);
    expect(model.popular.every((product) => product.id !== recent!.id)).toBe(true);
    expect(
      [...model.popular, ...model.readyStock].every(
        (product) => product.stockStatus !== "out-of-stock",
      ),
    ).toBe(true);
  });
});
