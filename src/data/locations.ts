export const deliveryLocations = [
  { id: "sittwe", name: { en: "Sittwe", my: "စစ်တွေ" } },
  { id: "mrauk-u", name: { en: "Mrauk-U", my: "မြောက်ဦး" } },
  { id: "kyauktaw", name: { en: "Kyauktaw", my: "ကျောက်တော်" } },
  { id: "minbya", name: { en: "Minbya", my: "မင်းပြား" } },
  { id: "ponnagyun", name: { en: "Ponnagyun", my: "ပုဏ္ဏားကျွန်း" } },
  { id: "rathedaung", name: { en: "Rathedaung", my: "ရသေ့တောင်" } },
  { id: "pauktaw", name: { en: "Pauktaw", my: "ပေါက်တော" } },
  { id: "myebon", name: { en: "Myebon", my: "မြေပုံ" } },
  { id: "kyaukpyu", name: { en: "Kyaukpyu", my: "ကျောက်ဖြူ" } },
  { id: "ramree", name: { en: "Ramree", my: "ရမ်းဗြဲ" } },
  { id: "thandwe", name: { en: "Thandwe", my: "သံတွဲ" } },
  { id: "taungup", name: { en: "Toungup", my: "တောင်ကုတ်" } },
  { id: "ann", name: { en: "Ann", my: "အမ်း" } },
  { id: "gwa", name: { en: "Gwa", my: "ဂွ" } },
  { id: "maungdaw", name: { en: "Maungdaw", my: "မောင်တော" } },
  { id: "buthidaung", name: { en: "Buthidaung", my: "ဘူးသီးတောင်" } },
  { id: "manaung", name: { en: "Manaung", my: "မာန်အောင်" } },
] as const;

export const verifiedDeliveryLocationIds = new Set([
  "sittwe",
  "kyaukpyu",
  "thandwe",
  "mrauk-u",
  "ann",
  "taungup",
]);

export function isVerifiedDeliveryLocation(id: string) {
  return verifiedDeliveryLocationIds.has(id);
}

export const townships = [
  "Sittwe",
  "Ponnagyun",
  "Pauktaw",
  "Rathedaung",
  "Kyauktaw",
  "Mrauk-U",
  "Minbya",
  "Myebon",
  "Ann",
  "Kyaukpyu",
  "Ramree",
  "Manaung",
  "Thandwe",
  "Taungup",
  "Gwa",
  "Maungdaw",
  "Buthidaung",
] as const;

export const townshipNames: Record<(typeof townships)[number], { en: string; my: string }> = {
  Sittwe: { en: "Sittwe", my: "စစ်တွေ" },
  Ponnagyun: { en: "Ponnagyun", my: "ပုဏ္ဏားကျွန်း" },
  Pauktaw: { en: "Pauktaw", my: "ပေါက်တော" },
  Rathedaung: { en: "Rathedaung", my: "ရသေ့တောင်" },
  Kyauktaw: { en: "Kyauktaw", my: "ကျောက်တော်" },
  "Mrauk-U": { en: "Mrauk-U", my: "မြောက်ဦး" },
  Minbya: { en: "Minbya", my: "မင်းပြား" },
  Myebon: { en: "Myebon", my: "မြေပုံ" },
  Ann: { en: "Ann", my: "အမ်း" },
  Kyaukpyu: { en: "Kyaukpyu", my: "ကျောက်ဖြူ" },
  Ramree: { en: "Ramree", my: "ရမ်းဗြဲ" },
  Manaung: { en: "Manaung", my: "မာန်အောင်" },
  Thandwe: { en: "Thandwe", my: "သံတွဲ" },
  Taungup: { en: "Taungup", my: "တောင်ကုတ်" },
  Gwa: { en: "Gwa", my: "ဂွ" },
  Maungdaw: { en: "Maungdaw", my: "မောင်တော" },
  Buthidaung: { en: "Buthidaung", my: "ဘူးသီးတောင်" },
};

export const codEligibleTownships = new Set([
  "Sittwe",
  "Kyaukpyu",
  "Thandwe",
  "Mrauk-U",
  "Ann",
  "Taungup",
]);
