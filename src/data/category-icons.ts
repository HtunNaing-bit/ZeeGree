import { CATEGORY_PHOTOS } from "@/data/image-registry";

export const categoryPhotoDirectory = "/images/categories";

export const categoryPhotos = CATEGORY_PHOTOS;

export type CategoryPhotoSlug = keyof typeof categoryPhotos;

export function categoryPhoto(slug: string) {
  return categoryPhotos[slug as CategoryPhotoSlug] ?? "/images/categories/for-you-edit.jpg";
}

export function categoryIcon(slug: string) {
  return categoryPhoto(slug);
}

export function isCategoryPhoto(src: string) {
  return src.startsWith(`${categoryPhotoDirectory}/`);
}

export function isCategoryIcon(src: string) {
  return isCategoryPhoto(src);
}
