export const VERIFIED_PRODUCT_IMAGES: Record<string, string[]> = {
  "studio-over-ear-headphones": ["/images/products/headphones.jpg"],
  "everyday-smart-watch": ["/images/products/watch.jpg"],
  "portable-bluetooth-speaker": ["/images/products/speaker.jpg"],
  "20000mah-power-bank": ["/images/products/power-bank.jpg"],
  "15-inch-student-laptop": ["/images/products/student-laptop-hp.jpg"],
  "cotton-crew-tshirt": ["/images/products/crew-tshirt.jpg"],
  "everyday-midi-dress": ["/images/products/midi-dress.jpg"],
  "gentle-face-wash": ["/images/products/face-wash.jpg"],
  "led-table-lamp": ["/images/products/table-lamp.jpg"],
  "nonstick-frying-pan": ["/images/products/frying-pan.jpg"],
  "everyday-running-sneakers": ["/images/products/running-sneakers.jpg"],
  "men-formal-shoes": ["/images/products/formal-shoes.jpg"],
  "leather-look-handbag": ["/images/products/handbag.jpg"],
  "travel-backpack-30l": ["/images/products/backpack.jpg"],
  "uv-protection-sunglasses": ["/images/products/sunglasses.jpg"],
  "insulated-sports-bottle": ["/images/products/bottle.jpg"],
  "yoga-mat-6mm": ["/images/products/yoga-mat.jpg"],
  "claw-hammer-16oz": ["/images/products/claw-hammer.jpg"],
};

export const CATEGORY_PHOTOS: Record<string, string> = {
  "for-you": "/images/categories/for-you-edit.jpg",
  mobiles: "/images/categories/mobiles-angle.jpg",
  electronics: "/images/categories/electronics.jpg",
  fashion: "/images/categories/fashion-shirt.jpg",
  beauty: "/images/categories/beauty.jpg",
  home: "/images/categories/home-lamp.jpg",
  appliances: "/images/categories/appliances-clean.jpg",
  shoes: "/images/categories/shoes.jpg",
  bags: "/images/categories/bags.jpg",
  kids: "/images/categories/kids.jpg",
  grocery: "/images/categories/grocery-basket.jpg",
  sports: "/images/categories/sports.jpg",
  tools: "/images/categories/tools.jpg",
  stationery: "/images/categories/stationery.jpg",
  "local-mart": "/images/categories/local-mart-longyi.jpg",
};

export function isIllustrationAsset(src: string | undefined) {
  if (!src) return false;
  return (
    src.includes("/images/fallbacks/") ||
    src.includes("/images/category-icons/") ||
    src.endsWith("placeholder.svg") ||
    src.endsWith(".svg")
  );
}

export function isRejectedImage(src: string | undefined) {
  return !src || isIllustrationAsset(src);
}
