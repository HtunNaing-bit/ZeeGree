import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { browseCategories, homeBrowseCategories } from "@/data/browse-categories";
import { CATEGORY_PHOTOS, VERIFIED_PRODUCT_IMAGES, isIllustrationAsset } from "@/data/image-registry";
import { hasAccurateImage, productImage } from "@/lib/images";

const publicDir = join(process.cwd(), "public");

function publicFile(src: string) {
  return join(publicDir, src.replace(/^\//, ""));
}

describe("image audit", () => {
  it("keeps merchandise photography separate from illustration fallbacks", () => {
    expect(existsSync(join(publicDir, "images/fallbacks"))).toBe(false);
    expect(existsSync(join(publicDir, "images/category-icons"))).toBe(false);
    for (const product of products) {
      const src = productImage(product);
      if (src) {
        expect(isIllustrationAsset(src)).toBe(false);
        expect(existsSync(publicFile(src))).toBe(true);
      } else {
        expect(hasAccurateImage(product)).toBe(false);
      }
      for (const gallerySrc of product.gallery) {
        expect(isIllustrationAsset(gallerySrc)).toBe(false);
        expect(existsSync(publicFile(gallerySrc))).toBe(true);
      }
    }
  });

  it("maps every homepage category to an existing photograph", () => {
    for (const category of homeBrowseCategories) {
      expect(category.image).toBe(CATEGORY_PHOTOS[category.slug]);
      expect(existsSync(publicFile(category.image))).toBe(true);
      expect(isIllustrationAsset(category.image)).toBe(false);
    }
    for (const category of browseCategories) {
      for (const group of category.groups) {
        for (const type of group.types) {
          if (!type.image) continue;
          expect(isIllustrationAsset(type.image)).toBe(false);
          expect(existsSync(publicFile(type.image))).toBe(true);
        }
      }
    }
  });

  it("keeps verified product mappings aligned with catalog galleries", () => {
    for (const [slug, gallery] of Object.entries(VERIFIED_PRODUCT_IMAGES)) {
      const product = products.find((item) => item.slug === slug);
      expect(product?.gallery).toEqual(gallery);
    }
  });
});
