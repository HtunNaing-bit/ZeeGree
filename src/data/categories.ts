import type { LocalizedText } from "@/types/locale";

export type Category = {
  slug: string;
  name: LocalizedText;
  image: string;
  subcategories: { slug: string; name: LocalizedText }[];
};

export const categories: Category[] = [
  {
    slug: "electronics",
    name: { en: "Electronics", my: "အီလက်ထရွန်နစ်" },
    image: "/images/categories/electronics.jpg",
    subcategories: [
      { slug: "audio", name: { en: "Audio", my: "အသံစက်များ" } },
      { slug: "wearables", name: { en: "Wearables", my: "ဝတ်ဆင်နိုင်သောစက်များ" } },
      { slug: "computers", name: { en: "Computers", my: "ကွန်ပျူတာ" } },
    ],
  },
  {
    slug: "mobile-accessories",
    name: { en: "Mobile Accessories", my: "မိုဘိုင်းအပိုပစ္စည်း" },
    image: "/images/categories/mobiles-angle.jpg",
    subcategories: [
      { slug: "chargers", name: { en: "Chargers", my: "အားသွင်းကြိုး" } },
      { slug: "cases", name: { en: "Cases", my: "ဖုန်းအိတ်" } },
      { slug: "power", name: { en: "Power Banks", my: "ပါဝါဘဏ်" } },
    ],
  },
  {
    slug: "mens-fashion",
    name: { en: "Men's Fashion", my: "အမျိုးသားဖက်ရှင်" },
    image: "/images/categories/fashion-shirt.jpg",
    subcategories: [
      { slug: "shirts", name: { en: "Shirts", my: "ရှပ်အင်္ကျီ" } },
      { slug: "bottoms", name: { en: "Bottoms", my: "ဘောင်းဘီ" } },
    ],
  },
  {
    slug: "womens-fashion",
    name: { en: "Women's Fashion", my: "အမျိုးသမီးဖက်ရှင်" },
    image: "/images/categories/fashion-shirt.jpg",
    subcategories: [
      { slug: "dresses", name: { en: "Dresses", my: "ဂါဝန်" } },
      { slug: "ethnic", name: { en: "Ethnic Wear", my: "ရိုးရာဝတ်စုံ" } },
    ],
  },
  {
    slug: "kids-baby",
    name: { en: "Kids & Baby", my: "ကလေးနှင့်ကလေးငယ်" },
    image: "/images/categories/kids.jpg",
    subcategories: [
      { slug: "clothing", name: { en: "Clothing", my: "အဝတ်အထည်" } },
      { slug: "care", name: { en: "Baby Care", my: "ကလေးစောင့်ရှောက်မှု" } },
    ],
  },
  {
    slug: "beauty",
    name: { en: "Beauty & Personal Care", my: "အလှအပနှင့်တစ်ကိုယ်ရေ" },
    image: "/images/categories/beauty.jpg",
    subcategories: [
      { slug: "skincare", name: { en: "Skincare", my: "အသားအရေ" } },
      { slug: "makeup", name: { en: "Makeup", my: "မိတ်ကပ်" } },
    ],
  },
  {
    slug: "home-kitchen",
    name: { en: "Home & Kitchen", my: "အိမ်နှင့်မီးဖိုချောင်" },
    image: "/images/categories/home-lamp.jpg",
    subcategories: [
      { slug: "kitchen", name: { en: "Kitchen", my: "မီးဖိုချောင်" } },
      { slug: "decor", name: { en: "Home Decor", my: "အိမ်အလှဆင်" } },
    ],
  },
  {
    slug: "shoes",
    name: { en: "Shoes", my: "ဖိနပ်" },
    image: "/images/categories/shoes.jpg",
    subcategories: [
      { slug: "sneakers", name: { en: "Sneakers", my: "အားကစားဖိနပ်" } },
      { slug: "formal", name: { en: "Formal", my: "ရုံးဖိနပ်" } },
    ],
  },
  {
    slug: "bags",
    name: { en: "Bags & Accessories", my: "အိတ်နှင့်အပိုပစ္စည်း" },
    image: "/images/categories/bags.jpg",
    subcategories: [
      { slug: "handbags", name: { en: "Handbags", my: "လက်ကိုင်အိတ်" } },
      { slug: "backpacks", name: { en: "Backpacks", my: "ကျောပိုးအိတ်" } },
    ],
  },
  {
    slug: "sports",
    name: { en: "Sports & Fitness", my: "အားကစားနှင့်ကြံ့ခိုင်ရေး" },
    image: "/images/categories/sports.jpg",
    subcategories: [
      { slug: "fitness", name: { en: "Fitness", my: "ကြံ့ခိုင်ရေး" } },
      { slug: "outdoor", name: { en: "Outdoor", my: "ပြင်ပ" } },
    ],
  },
  {
    slug: "tools",
    name: { en: "Tools & Hardware", my: "ကိရိယာနှင့်ဟာ့ဒ်ဝဲ" },
    image: "/images/categories/tools.jpg",
    subcategories: [
      { slug: "hand-tools", name: { en: "Hand Tools", my: "လက်သုံးကိရိယာ" } },
      { slug: "hardware", name: { en: "Hardware", my: "ဟာ့ဒ်ဝဲ" } },
    ],
  },
  {
    slug: "stationery",
    name: { en: "Stationery", my: "စာရေးကိရိယာ" },
    image: "/images/categories/stationery.jpg",
    subcategories: [
      { slug: "notebooks", name: { en: "Notebooks", my: "မှတ်စုစာအုပ်" } },
      { slug: "writing", name: { en: "Writing", my: "စာရေးကိရိယာ" } },
    ],
  },
  {
    slug: "local-products",
    name: { en: "Local Products", my: "ဒေသထွက်ပစ္စည်း" },
    image: "/images/categories/local-mart-longyi.jpg",
    subcategories: [
      { slug: "textiles", name: { en: "Textiles", my: "အထည်အလိပ်" } },
      { slug: "handicrafts", name: { en: "Handicrafts", my: "လက်မှုပစ္စည်း" } },
      { slug: "food", name: { en: "Local Food", my: "ဒေသအစားအစာ" } },
    ],
  },
  {
    slug: "food-grocery",
    name: { en: "Food & Grocery", my: "အစားအစာနှင့်ကုန်စုံ" },
    image: "/images/categories/grocery-basket.jpg",
    subcategories: [
      { slug: "staples", name: { en: "Staples", my: "အခြေခံစားကုန်" } },
      { slug: "beverages", name: { en: "Tea & Drinks", my: "လက်ဖက်ရည်" } },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
