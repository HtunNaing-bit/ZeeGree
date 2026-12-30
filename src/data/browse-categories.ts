import { categoryPhoto } from "@/data/category-icons";
import { VERIFIED_PRODUCT_IMAGES } from "@/data/image-registry";
import type { LocalizedText } from "@/types/locale";
import type { CustomerProduct } from "@/types/product";

export type BrowseType = {
  slug: string;
  name: LocalizedText;
  image: string;
  productSlugs: string[];
  href?: string;
};

export type BrowseGroup = {
  slug: string;
  name: LocalizedText;
  types: BrowseType[];
};

export type BrowseCategory = {
  slug: string;
  name: LocalizedText;
  shortName: LocalizedText;
  image: string;
  href: string;
  groups: BrowseGroup[];
};

const placeholder = "";

function type(
  slug: string,
  en: string,
  my: string,
  image: string,
  productSlugs: string[],
  href?: string,
): BrowseType {
  return { slug, name: { en, my }, image, productSlugs, href };
}

const browseCategorySource: BrowseCategory[] = [
  {
    slug: "for-you",
    name: { en: "For You", my: "သင့်အတွက်" },
    shortName: { en: "For You", my: "သင့်အတွက်" },
    image: "/images/categories/for-you-edit.jpg",
    href: "/categories?category=for-you",
    groups: [],
  },
  {
    slug: "mobiles",
    name: { en: "Mobiles", my: "မိုဘိုင်း" },
    shortName: { en: "Mobiles", my: "မိုဘိုင်း" },
    image: "/images/products/phone-2.jpg",
    href: "/categories?category=mobiles",
    groups: [
      {
        slug: "phones",
        name: { en: "Phones", my: "ဖုန်းများ" },
        types: [
          type("smartphones", "Smartphones", "စမတ်ဖုန်း", "/images/products/phone-2.jpg", [
            "android-smartphone-128gb",
          ]),
        ],
      },
      {
        slug: "mobile-accessories",
        name: { en: "Accessories", my: "အပိုပစ္စည်း" },
        types: [
          type("phone-cases", "Phone Cases", "ဖုန်းအိတ်", placeholder, [
            "tempered-glass-phone-case",
          ]),
          type("chargers", "Chargers", "အားသွင်းခေါင်း", "/images/products/charger.jpg", [
            "usb-c-fast-charger-33w",
          ]),
          type("charging-cables", "Charging Cables", "အားသွင်းကြိုး", "/images/products/cable.jpg", [
            "braided-usb-c-cable",
          ]),
          type("power-banks", "Power Banks", "ပါဝါဘဏ်", "/images/products/powerbank.jpg", [
            "20000mah-power-bank",
          ]),
          type("mobile-holders", "Mobile Holders", "ဖုန်းတင်ခုံ", placeholder, [
            "phone-ring-holder",
          ]),
          type("neckbands", "Neckband Earphones", "လည်ပင်းနားကြပ်", placeholder, [
            "wireless-neckband",
          ]),
        ],
      },
    ],
  },
  {
    slug: "electronics",
    name: { en: "Electronics", my: "အီလက်ထရွန်နစ်" },
    shortName: { en: "Electronics", my: "အီလက်ထရွန်း" },
    image: "/images/products/earbuds.jpg",
    href: "/categories?category=electronics",
    groups: [
      {
        slug: "audio",
        name: { en: "Audio", my: "အသံစက်" },
        types: [
          type("earbuds", "Earbuds", "နားကြပ်", "/images/products/earbuds.jpg", [
            "wireless-bluetooth-earbuds",
          ]),
          type("headphones", "Headphones", "ခေါင်းစွပ်နားကြပ်", "/images/products/headphones.jpg", [
            "studio-over-ear-headphones",
          ]),
          type("speakers", "Bluetooth Speakers", "ဘလူးတုသ် စပီကာ", "/images/products/speaker.jpg", [
            "portable-bluetooth-speaker",
          ]),
        ],
      },
      {
        slug: "computers",
        name: { en: "Computers", my: "ကွန်ပျူတာ" },
        types: [
          type("laptops", "Laptops", "လက်ပ်တော့", "/images/products/laptop.jpg", [
            "15-inch-student-laptop",
          ]),
          type("keyboards", "Keyboards", "ကီးဘုတ်", "/images/products/keyboard.jpg", [
            "wireless-keyboard-mouse-set",
          ]),
          type("mouse", "Mouse", "မောက်စ်", "/images/products/mouse.jpg", [
            "wireless-keyboard-mouse-set",
          ]),
          type(
            "computer-accessories",
            "Computer Accessories",
            "ကွန်ပျူတာအပိုပစ္စည်း",
            "",
            ["led-desk-monitor-light", "laptop-sleeve-14"],
          ),
        ],
      },
      {
        slug: "smart-devices",
        name: { en: "Smart Devices", my: "စမတ်စက်များ" },
        types: [
          type("smart-watches", "Smart Watches", "စမတ်နာရီ", "/images/products/watch.jpg", [
            "everyday-smart-watch",
          ]),
          type("cameras", "Cameras", "ကင်မရာ", "/images/products/camera.jpg", [
            "compact-digital-camera",
          ]),
        ],
      },
    ],
  },
  {
    slug: "fashion",
    name: { en: "Fashion", my: "ဖက်ရှင်" },
    shortName: { en: "Fashion", my: "ဖက်ရှင်" },
    image: "/images/products/shirt.jpg",
    href: "/categories?category=fashion",
    groups: [
      {
        slug: "clothing",
        name: { en: "Clothing", my: "အဝတ်အထည်" },
        types: [
          type("mens-clothing", "Men's Clothing", "အမျိုးသားအဝတ်", "/images/products/shirt.jpg", [
            "cotton-crew-tshirt",
            "oxford-casual-shirt",
            "slim-fit-jeans",
            "lightweight-wind-jacket",
            "men-formal-trousers",
            "men-linen-kurta",
          ]),
          type("womens-clothing", "Women's Clothing", "အမျိုးသမီးအဝတ်", "/images/products/kurti.jpg", [
            "everyday-midi-dress",
            "printed-cotton-saree",
            "embroidered-kurti",
            "women-palazzo-set",
            "women-cotton-dupatta",
          ]),
          type("childrens-clothing", "Children's Clothing", "ကလေးအဝတ်", placeholder, [
            "kids-cotton-set",
            "baby-onesie-pack",
          ]),
          type("t-shirts", "T-Shirts", "တီရှပ်", "/images/products/tshirt.jpg", [
            "cotton-crew-tshirt",
          ]),
          type("shirts", "Shirts", "ရှပ်အင်္ကျီ", "/images/products/shirt.jpg", [
            "oxford-casual-shirt",
            "men-linen-kurta",
            "rakhine-cotton-shirt",
          ]),
          type("jeans", "Jeans", "ဂျင်းဘောင်းဘီ", "/images/products/jeans.jpg", ["slim-fit-jeans"]),
          type("dresses", "Dresses", "ဂါဝန်", placeholder, ["everyday-midi-dress"]),
          type("traditional-clothing", "Traditional Clothing", "ရိုးရာအဝတ်", "/images/products/saree.jpg", [
            "men-linen-kurta",
            "printed-cotton-saree",
            "embroidered-kurti",
            "women-palazzo-set",
            "women-cotton-dupatta",
            "rakhine-handwoven-longyi",
          ]),
        ],
      },
    ],
  },
  {
    slug: "beauty",
    name: { en: "Beauty", my: "အလှအပ" },
    shortName: { en: "Beauty", my: "အလှအပ" },
    image: "/images/categories/beauty.jpg",
    href: "/categories?category=beauty",
    groups: [
      {
        slug: "beauty-care",
        name: { en: "Beauty & Care", my: "အလှနှင့်စောင့်ရှောက်မှု" },
        types: [
          type("skincare", "Skincare", "အသားအရေ", "/images/products/cosmetics.jpg", [
            "vitamin-c-face-serum",
            "gentle-face-wash",
            "sunscreen-spf50",
          ]),
          type("hair-care", "Hair Care", "ဆံပင်စောင့်ရှောက်မှု", placeholder, ["hair-oil-coconut"]),
          type("makeup", "Makeup", "မိတ်ကပ်", placeholder, ["matte-lipstick-set"]),
          type("fragrance", "Fragrance", "ရေမွှေး", placeholder, ["eau-de-parfum-50ml"]),
          type("personal-care", "Personal Care", "တစ်ကိုယ်ရေ", "/images/products/cosmetics.jpg", [
            "gentle-face-wash",
            "sunscreen-spf50",
            "hair-oil-coconut",
          ]),
        ],
      },
    ],
  },
  {
    slug: "home",
    name: { en: "Home & Living", my: "အိမ်နှင့်နေထိုင်မှု" },
    shortName: { en: "Home", my: "အိမ်" },
    image: "/images/products/lamp.jpg",
    href: "/categories?category=home",
    groups: [
      {
        slug: "home-living",
        name: { en: "Home", my: "အိမ်" },
        types: [
          type("kitchen", "Kitchen", "မီးဖိုချောင်", "/images/products/spices.jpg", [
            "kitchen-storage-jars",
            "kitchen-spice-box",
          ]),
          type("lighting", "Lighting", "မီးအလင်း", "/images/products/lamp.jpg", [
            "led-table-lamp",
            "rakhine-home-lantern",
          ]),
          type("bedding", "Bedding", "အိပ်ရာခင်း", placeholder, [
            "cotton-bedsheet-set",
            "baby-cotton-blanket",
          ]),
          type("storage", "Storage", "သိုလှောင်ပစ္စည်း", placeholder, ["kitchen-storage-jars"]),
          type("home-decoration", "Home Decoration", "အိမ်အလှဆင်", placeholder, [
            "rakhine-table-runner",
            "rakhine-cotton-throw",
            "woven-floor-mat",
            "coastal-clay-serving-bowl",
          ]),
          type("cleaning-supplies", "Cleaning Supplies", "သန့်ရှင်းရေး", placeholder, [
            "floor-cleaning-mop",
          ]),
        ],
      },
    ],
  },
  {
    slug: "appliances",
    name: { en: "Appliances", my: "အိမ်သုံးစက်" },
    shortName: { en: "Appliances", my: "အိမ်သုံး" },
    image: placeholder,
    href: "/categories?category=appliances",
    groups: [
      {
        slug: "cookware",
        name: { en: "Cookware", my: "ချက်ပြုတ်ပစ္စည်း" },
        types: [
          type("cookware-sets", "Cookware", "ချက်ပြုတ်ပစ္စည်း", placeholder, [
            "nonstick-frying-pan",
            "stainless-cookware-set",
          ]),
        ],
      },
    ],
  },
  {
    slug: "shoes",
    name: { en: "Shoes", my: "ဖိနပ်" },
    shortName: { en: "Shoes", my: "ဖိနပ်" },
    image: "/images/products/sneakers.jpg",
    href: "/categories?category=shoes",
    groups: [
      {
        slug: "footwear",
        name: { en: "Footwear", my: "ဖိနပ်" },
        types: [
          type("sneakers", "Sneakers", "အားကစားဖိနပ်", "/images/products/sneakers.jpg", [
            "everyday-running-sneakers",
            "women-walking-shoes",
          ]),
          type("formal-shoes", "Formal Shoes", "ရုံးဖိနပ်", placeholder, [
            "men-formal-shoes",
            "women-block-heels",
            "school-black-shoes",
          ]),
          type("sandals", "Sandals", "ဖိနပ်ညှပ်", placeholder, [
            "unisex-slide-sandals",
            "kids-sandals",
          ]),
        ],
      },
    ],
  },
  {
    slug: "bags",
    name: { en: "Bags", my: "အိတ်" },
    shortName: { en: "Bags", my: "အိတ်" },
    image: "/images/products/backpack.jpg",
    href: "/categories?category=bags",
    groups: [
      {
        slug: "bags-accessories",
        name: { en: "Bags", my: "အိတ်" },
        types: [
          type("handbags", "Handbags", "လက်ကိုင်အိတ်", "/images/products/bag.jpg", [
            "leather-look-handbag",
            "crossbody-sling-bag",
            "women-clutch-evening",
            "women-handbag-tote",
            "handmade-market-bag",
          ]),
          type("backpacks", "Backpacks", "ကျောပိုးအိတ်", "/images/products/backpack.jpg", [
            "travel-backpack-30l",
            "kids-school-backpack",
          ]),
          type("laptop-sleeves", "Laptop Sleeves", "လက်ပ်တော့အိတ်", placeholder, ["laptop-sleeve-14"]),
          type("sunglasses", "Sunglasses", "နေကာမျက်မှန်", "/images/products/sunglasses.jpg", [
            "uv-protection-sunglasses",
          ]),
        ],
      },
    ],
  },
  {
    slug: "kids",
    name: { en: "Kids & Baby", my: "ကလေး" },
    shortName: { en: "Kids", my: "ကလေး" },
    image: placeholder,
    href: "/categories?category=kids",
    groups: [
      {
        slug: "kids-baby",
        name: { en: "Kids & Baby", my: "ကလေး" },
        types: [
          type("kids-clothing", "Kids Clothing", "ကလေးအဝတ်", placeholder, [
            "kids-cotton-set",
            "baby-onesie-pack",
          ]),
          type("baby-care", "Baby Care", "ကလေးစောင့်ရှောက်မှု", placeholder, [
            "baby-feeding-bottle-set",
            "baby-cotton-blanket",
          ]),
          type("kids-shoes", "Kids Shoes", "ကလေးဖိနပ်", placeholder, [
            "kids-sandals",
            "school-black-shoes",
          ]),
          type("school-bags", "School Bags", "ကျောင်းအိတ်", placeholder, ["kids-school-backpack"]),
        ],
      },
    ],
  },
  {
    slug: "grocery",
    name: { en: "Grocery", my: "ကုန်စုံ" },
    shortName: { en: "Grocery", my: "ကုန်စုံ" },
    image: "/images/products/rice.jpg",
    href: "/categories?category=grocery",
    groups: [
      {
        slug: "food",
        name: { en: "Food & Grocery", my: "အစားအစာ" },
        types: [
          type("staples", "Staples", "အခြေခံစားကုန်", "/images/products/rice.jpg", [
            "premium-jasmine-rice-5kg",
            "mixed-grocery-staples",
            "instant-noodle-carton",
            "kitchen-spice-box",
          ]),
          type("tea-drinks", "Tea & Drinks", "လက်ဖက်ရည်", placeholder, [
            "assam-tea-500g",
            "green-tea-bags",
          ]),
          type("local-food", "Local Food", "ဒေသအစားအစာ", "/images/products/dried-fish.jpg", [
            "rakhine-dried-fish-pack",
            "rakhine-ngapi-jar",
            "local-sesame-snack",
          ]),
        ],
      },
    ],
  },
  {
    slug: "sports",
    name: { en: "Sports", my: "အားကစား" },
    shortName: { en: "Sports", my: "အားကစား" },
    image: "/images/products/bottle.jpg",
    href: "/categories?category=sports",
    groups: [
      {
        slug: "sports-fitness",
        name: { en: "Sports", my: "အားကစား" },
        types: [
          type("fitness", "Fitness", "ကြံ့ခိုင်ရေး", placeholder, [
            "yoga-mat-6mm",
            "adjustable-dumbbell-pair",
            "resistance-band-set",
          ]),
          type("outdoor", "Outdoor", "ပြင်ပ", "/images/products/bottle.jpg", [
            "insulated-sports-bottle",
            "football-size-5",
          ]),
        ],
      },
    ],
  },
  {
    slug: "tools",
    name: { en: "Tools", my: "ကိရိယာ" },
    shortName: { en: "Tools", my: "ကိရိယာ" },
    image: "/images/products/tape.jpg",
    href: "/categories?category=tools",
    groups: [
      {
        slug: "tools-hardware",
        name: { en: "Tools", my: "ကိရိယာ" },
        types: [
          type("hand-tools", "Hand Tools", "လက်သုံးကိရိယာ", placeholder, [
            "household-tool-kit",
            "claw-hammer-16oz",
            "screwdriver-set-12pc",
          ]),
          type("hardware", "Hardware", "ဟာ့ဒ်ဝဲ", "/images/products/tape.jpg", [
            "measuring-tape-5m",
            "led-torch-rechargeable",
          ]),
        ],
      },
    ],
  },
  {
    slug: "stationery",
    name: { en: "Stationery", my: "စာရေးကိရိယာ" },
    shortName: { en: "Stationery", my: "စာရေး" },
    image: placeholder,
    href: "/categories?category=stationery",
    groups: [
      {
        slug: "stationery-items",
        name: { en: "Stationery", my: "စာရေးကိရိယာ" },
        types: [
          type("notebooks", "Notebooks", "မှတ်စုစာအုပ်", placeholder, [
            "a5-notebook-pack",
            "desk-organizer",
          ]),
          type("writing", "Writing", "စာရေးကိရိယာ", placeholder, [
            "gel-pen-set",
            "geometry-box",
            "sketch-color-pencils",
          ]),
        ],
      },
    ],
  },
  {
    slug: "local-mart",
    name: { en: "Local Mart", my: "ဒေသဈေး" },
    shortName: { en: "Local Mart", my: "ဒေသဈေး" },
    image: "/images/categories/local-mart-longyi.jpg",
    href: "/local-mart",
    groups: [
      {
        slug: "local-goods",
        name: { en: "Local goods", my: "ဒေသကုန်" },
        types: [
          type(
            "local-food",
            "Local Food",
            "ဒေသအစားအစာ",
            "/images/products/spices.jpg",
            ["rakhine-dried-fish-pack", "rakhine-ngapi-jar", "local-sesame-snack"],
            "/local-mart?browse=local-mart&type=local-food",
          ),
          type(
            "traditional-clothing",
            "Traditional Clothing",
            "ရိုးရာအဝတ်",
            "/images/local-mart/rakhine-longyi.jpg",
            ["rakhine-handwoven-longyi", "rakhine-cotton-shirt"],
            "/local-mart?browse=local-mart&type=traditional-clothing",
          ),
          type(
            "dried-seafood",
            "Dried Seafood",
            "ပင်လယ်စာခြောက်",
            "/images/products/dried-fish.jpg",
            ["rakhine-dried-fish-pack", "rakhine-ngapi-jar"],
            "/local-mart?browse=local-mart&type=dried-seafood",
          ),
          type(
            "handmade",
            "Handmade Products",
            "လက်လုပ်ပစ္စည်း",
            placeholder,
            [
              "mrauk-u-bamboo-basket",
              "coastal-clay-serving-bowl",
              "handmade-market-bag",
              "woven-floor-mat",
            ],
            "/local-mart?browse=local-mart&type=handmade",
          ),
          type(
            "local-grocery",
            "Local Grocery",
            "ဒေသကုန်စုံ",
            "/images/categories/grocery-basket.jpg",
            ["premium-jasmine-rice-5kg", "mixed-grocery-staples", "kitchen-spice-box"],
            "/local-mart?browse=local-mart&type=local-grocery",
          ),
          type(
            "local-fashion",
            "Local Fashion",
            "ဒေသဖက်ရှင်",
            "/images/local-mart/rakhine-jacket.jpg",
            ["rakhine-cotton-shirt", "rakhine-handwoven-longyi", "handmade-market-bag"],
            "/local-mart?browse=local-mart&type=local-fashion",
          ),
          type("local-shops", "Local Shops", "ဒေသဆိုင်များ", "", [], "/local-mart#stores"),
          type(
            "made-in-rakhine",
            "Made in Rakhine",
            "ရခိုင်ထုတ်",
            "/images/collections/local-longyi.jpg",
            [],
            "/made-in-rakhine",
          ),
        ],
      },
    ],
  },
];

const CATEGORY_ORDER = [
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
  "stationery",
  "local-mart",
];

function withBrowseImages(category: BrowseCategory): BrowseCategory {
  return {
    ...category,
    image: categoryPhoto(category.slug),
    groups: category.groups.map((group) => ({
      ...group,
      types: group.types.map((item) => {
        const verified = item.productSlugs
          .map((slug) => VERIFIED_PRODUCT_IMAGES[slug]?.[0])
          .find((src): src is string => Boolean(src));
        const curated =
          item.image.startsWith("/images/categories/") ||
          item.image.startsWith("/images/collections/") ||
          item.image.startsWith("/images/local-mart/") ||
          item.image.startsWith("/images/local/");
        return { ...item, image: curated ? item.image : (verified ?? "") };
      }),
    })),
  };
}

export const browseCategories: BrowseCategory[] = CATEGORY_ORDER.map((slug) => {
  const category = browseCategorySource.find((item) => item.slug === slug);
  if (!category) throw new Error(`Missing browse category ${slug}`);
  return withBrowseImages(category);
});

export const homeBrowseCategories = browseCategories
  .filter((category) => category.slug !== "stationery")
  .map((category) => ({
    slug: category.slug,
    shortName: category.shortName,
    image: category.image,
    href: category.slug === "for-you" ? "/categories?category=for-you" : category.href,
  }));

export function getBrowseCategory(slug: string) {
  return browseCategories.find((category) => category.slug === slug);
}

export function browseTypes(category: BrowseCategory) {
  return category.groups.flatMap((group) => group.types);
}

export function getBrowseType(categorySlug: string, typeSlug: string) {
  const category = getBrowseCategory(categorySlug);
  return category ? browseTypes(category).find((item) => item.slug === typeSlug) : undefined;
}

export function browseProductSlugs(categorySlug: string, typeSlug?: string) {
  const category = getBrowseCategory(categorySlug);
  if (!category) return [];
  const types = typeSlug
    ? browseTypes(category).filter((item) => item.slug === typeSlug)
    : browseTypes(category);
  return [...new Set(types.flatMap((item) => item.productSlugs))];
}

export function matchesBrowse(
  product: Pick<CustomerProduct, "slug" | "isLocal" | "publicationStatus">,
  categorySlug: string,
  typeSlug?: string,
) {
  if (product.publicationStatus !== "published") return false;
  if (categorySlug === "local-mart" && typeSlug === "made-in-rakhine") {
    return product.isLocal;
  }
  const slugs = browseProductSlugs(categorySlug, typeSlug);
  return slugs.includes(product.slug);
}

export function browseResultsHref(categorySlug: string, typeSlug?: string) {
  const typeItem = typeSlug ? getBrowseType(categorySlug, typeSlug) : undefined;
  if (typeItem?.href) return typeItem.href;
  const params = new URLSearchParams({ browse: categorySlug });
  if (typeSlug) params.set("type", typeSlug);
  return `/search?${params.toString()}`;
}

export const browseRouteSlugs = browseCategories
  .map((category) => category.slug)
  .filter((slug) => slug !== "local-mart" && slug !== "for-you");
