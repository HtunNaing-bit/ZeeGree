import type { LocalizedText } from "@/types/locale";

export type SupportMessage = {
  id: string;
  from: "customer" | "support";
  body: LocalizedText;
  at: string;
};

export type SupportThread = {
  id: string;
  topic: string;
  status: "open" | "pending" | "resolved";
  unread: number;
  orderNumber?: string;
  productSlug?: string;
  messages: SupportMessage[];
};

export const demoThreads: SupportThread[] = [
  {
    id: "th_1",
    topic: "order",
    status: "open",
    unread: 1,
    orderNumber: "ZG-2026-1001",
    messages: [
      {
        id: "m1",
        from: "customer",
        body: {
          en: "Please confirm when the remaining balance will be due.",
          my: "ကျန်ငွေကို ဘယ်အချိန် ပေးရမလဲ အတည်ပြုပေးပါ။",
        },
        at: "2026-12-22T10:12:00",
      },
      {
        id: "m2",
        from: "support",
        body: {
          en: "This is a demonstration conversation. Remaining balance is shown on the order page after local warehouse arrival.",
          my: "ဤသည် စမ်းသပ်စကားပြောမှု ဖြစ်သည်။ ဒေသတွင်းဂိုဒေါင် ရောက်ပြီးနောက် ကျန်ငွေကို အော်ဒါစာမျက်နှာတွင် ပြသည်။",
        },
        at: "2026-12-22T10:40:00",
      },
    ],
  },
  {
    id: "th_2",
    topic: "payment",
    status: "pending",
    unread: 0,
    orderNumber: "ZG-2026-1004",
    messages: [
      {
        id: "m3",
        from: "customer",
        body: {
          en: "I uploaded a payment screenshot. Has it been verified?",
          my: "ငွေပေးချေမှု ဓာတ်ပုံ တင်ထားသည်။ စစ်ဆေးပြီးပြီလား။",
        },
        at: "2026-12-24T16:02:00",
      },
      {
        id: "m4",
        from: "support",
        body: {
          en: "Screenshots never confirm payment automatically. This sandbox payment is still pending verification.",
          my: "ဓာတ်ပုံတင်ရုံဖြင့် ငွေပေးချေမှု အလိုအလျောက် အတည်မဖြစ်ပါ။ ဤစမ်းသပ်ငွေပေးချေမှုသည် စစ်ဆေးဆဲ ဖြစ်သည်။",
        },
        at: "2026-12-24T16:20:00",
      },
    ],
  },
];

export const faqs = [
  {
    q: { en: "How do I place an order?", my: "အော်ဒါ ဘယ်လိုတင်ရမလဲ။" },
    a: {
      en: "Add products to the cart, enter a delivery address, choose full payment or deposit, then submit a sandbox payment for verification.",
      my: "ခြင်းတောင်းထဲ ပစ္စည်းထည့်ပါ၊ ပို့ဆောင်မည့်လိပ်စာဖြည့်ပါ၊ အပြည့်ပေးချေမှု သို့မဟုတ် စရန်ငွေ ရွေးပါ၊ ထို့နောက် စမ်းသပ်ငွေပေးချေမှု တင်ပါ။",
    },
  },
  {
    q: { en: "When is the remaining deposit due?", my: "ကျန်ငွေ ဘယ်အချိန် ပေးရမလဲ။" },
    a: {
      en: "For deposit orders, the remaining balance is due after the item reaches the local warehouse and before final delivery.",
      my: "စရန်ငွေအော်ဒါများတွင် ပစ္စည်းသည် ဒေသတွင်းဂိုဒေါင်သို့ ရောက်ပြီး နောက်ဆုံးပို့ဆောင်မှုမတိုင်မီ ကျန်ငွေ ပေးရသည်။",
    },
  },
  {
    q: { en: "Does a payment screenshot confirm my order?", my: "ငွေပေးချေမှု ဓာတ်ပုံတင်ရုံဖြင့် အော်ဒါ အတည်ဖြစ်သလား။" },
    a: {
      en: "No. Screenshots are reviewed by staff. Phase 1 uses sandbox demonstration payments only.",
      my: "မဟုတ်ပါ။ ဓာတ်ပုံကို ဝန်ထမ်းများ စစ်ဆေးသည်။ အဆင့် ၁ တွင် စမ်းသပ်ငွေပေးချေမှုသာ ရှိသည်။",
    },
  },
];
