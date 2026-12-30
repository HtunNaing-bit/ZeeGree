import { VERIFIED_PRODUCT_IMAGES, isIllustrationAsset, isRejectedImage } from "@/data/image-registry";
import { isCategoryPhoto } from "@/data/category-icons";
import { getProductBySlug } from "@/data/products";
import type { CustomerProduct } from "@/types/product";

export { isIllustrationAsset };

type ImageProduct = Pick<CustomerProduct, "slug" | "category" | "gallery"> & {
  subcategory?: string;
};

export function productGallery(product: ImageProduct) {
  const verified = VERIFIED_PRODUCT_IMAGES[product.slug];
  if (verified?.length) return verified;
  return product.gallery.filter((src) => src && !isRejectedImage(src));
}

export function productImage(
  galleryOrProduct: string[] | ImageProduct | undefined,
): string | null {
  if (!galleryOrProduct) return null;
  if (Array.isArray(galleryOrProduct)) {
    const src = galleryOrProduct.find((item) => item && !isRejectedImage(item));
    return src ?? null;
  }
  return productGallery(galleryOrProduct)[0] ?? null;
}

export function hasAccurateImage(
  galleryOrProduct: string[] | ImageProduct | undefined,
) {
  return Boolean(productImage(galleryOrProduct));
}

export function catalogImageForSlug(slug: string) {
  const product = getProductBySlug(slug);
  return product ? productImage(product) : null;
}

export function imageFitClass(src: string) {
  if (isCategoryPhoto(src)) return "object-contain";
  if (src.endsWith("case.jpg")) return "object-cover object-[22%_center]";
  if (src.endsWith("lamp.jpg") || src.endsWith("home.jpg")) return "object-cover object-[34%_42%]";
  if (src.endsWith("student-laptop-hp.jpg")) return "object-cover object-center";
  if (src.endsWith("midi-dress.jpg")) return "object-cover object-[center_18%]";
  if (src.endsWith("shirt.jpg") || src.endsWith("fashion.jpg")) return "object-cover object-[center_40%]";
  if (src.includes("/images/campaigns/") || src.includes("/images/collections/")) return "object-cover";
  return "object-contain";
}

export function isLifestyleImage(src: string) {
  return (
    src.includes("/images/local/") ||
    src.includes("/images/local-mart/") ||
    src.includes("/images/campaigns/") ||
    src.includes("/images/collections/") ||
    src.endsWith("case.jpg") ||
    src.endsWith("saree.jpg") ||
    src.endsWith("kurti.jpg") ||
    src.endsWith("kurta.jpg") ||
    src.endsWith("jeans.jpg") ||
    src.endsWith("rice.jpg") ||
    src.endsWith("earbuds.jpg") ||
    src.endsWith("headphones.jpg") ||
    src.endsWith("phone-2.jpg") ||
    src.endsWith("watch.jpg")
  );
}
