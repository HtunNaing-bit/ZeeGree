import type { LocalizedText } from "@/types/locale";

export type LocalStore = {
  slug: string;
  name: LocalizedText;
  logo: string;
  location: LocalizedText;
  townshipId: string;
  description: LocalizedText;
  policies: LocalizedText;
  rating: number;
  reviewCount: number;
};

export const localStores: LocalStore[] = [
  {
    slug: "sittwe-weaves",
    name: { en: "Sittwe Weaves", my: "စစ်တွေ ရက်ကန်း" },
    logo: "/images/local-mart/store-weaves-longyi.jpg",
    location: { en: "Sittwe, Rakhine", my: "စစ်တွေ၊ ရခိုင်" },
    townshipId: "sittwe",
    description: {
      en: "A household weaving studio producing longyi, throws, and table linens in small batches.",
      my: "လုံချည်၊ ခြုံထည်နှင့် စားပွဲခင်းများကို အသုတ်လိုက် ရက်လုပ်သော အိမ်တွင်းရက်ကန်း။",
    },
    policies: {
      en: "Local delivery in 3–7 days. Returns accepted for unused textiles within 7 days.",
      my: "၃–၇ ရက်အတွင်း ဒေသတွင်းပို့ဆောင်သည်။ မသုံးရသေးသော အထည်ကို ၇ ရက်အတွင်း ပြန်ပို့နိုင်သည်။",
    },
    rating: 4.8,
    reviewCount: 42,
  },
  {
    slug: "mrauk-u-crafts",
    name: { en: "Mrauk U Crafts", my: "မြောက်ဦး လက်မှု" },
    logo: "",
    location: { en: "Mrauk-U, Rakhine", my: "မြောက်ဦး၊ ရခိုင်" },
    townshipId: "mrauk-u",
    description: {
      en: "Bamboo, clay, and fibre household goods made by local craft families.",
      my: "ဒေသလက်မှုမိသားစုများ ပြုလုပ်သော ဝါး၊ မြေနှင့် အမျှင်အိမ်သုံးပစ္စည်းများ။",
    },
    policies: {
      en: "Handmade items may vary slightly. Contact support for breakage on arrival.",
      my: "လက်လုပ်ပစ္စည်း အနည်းငယ်ကွဲနိုင်သည်။ ရောက်ရှိချိန် ပျက်စီးပါက အကူအညီဌာနကို ဆက်သွယ်ပါ။",
    },
    rating: 4.6,
    reviewCount: 28,
  },
  {
    slug: "bay-of-bengal-foods",
    name: { en: "Bay of Bengal Foods", my: "ဘင်္ဂလားပင်လယ် စားသောက်ကုန်" },
    logo: "",
    location: { en: "Sittwe, Rakhine", my: "စစ်တွေ၊ ရခိုင်" },
    townshipId: "sittwe",
    description: {
      en: "Dried seafood and pantry foods packed for Rakhine households.",
      my: "ရခိုင်အိမ်များအတွက် ထုပ်ပိုးထားသော ငါးခြောက်နှင့် စားဖိုချောင်ကုန်။",
    },
    policies: {
      en: "Food items are not returnable after opening. Report damaged packs within 24 hours.",
      my: "ဖွင့်ပြီးသော အစားအစာကို ပြန်မပို့နိုင်ပါ။ ပျက်စီးသောထုပ်ကို ၂၄ နာရီအတွင်း အကြောင်းကြားပါ။",
    },
    rating: 4.4,
    reviewCount: 51,
  },
  {
    slug: "rakhine-home-studio",
    name: { en: "Rakhine Home Studio", my: "ရခိုင် အိမ်စတူဒီယို" },
    logo: "",
    location: { en: "Thandwe, Rakhine", my: "သံတွဲ၊ ရခိုင်" },
    townshipId: "thandwe",
    description: {
      en: "Small-batch clothing, bags, and home pieces from a Thandwe workshop.",
      my: "သံတွဲ အလုပ်ရုံမှ အသုတ်ငယ် အဝတ်အထည်၊ အိတ်နှင့် အိမ်သုံးပစ္စည်း။",
    },
    policies: {
      en: "Made-to-order pieces may take 7–12 days. Size exchanges within 7 days.",
      my: "မှာယူပြုလုပ်သော ပစ္စည်းများ ၇–၁၂ ရက် ကြာနိုင်သည်။ အရွယ်အစား ၇ ရက်အတွင်း လဲနိုင်သည်။",
    },
    rating: 4.5,
    reviewCount: 19,
  },
];

export function getStore(slug: string) {
  return localStores.find((store) => store.slug === slug);
}
