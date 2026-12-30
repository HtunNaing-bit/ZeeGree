import type { CustomerProduct } from "@/types/product";

export type FulfillmentGroup = "local-mart" | "ready-stock" | "india-preorder";

export function fulfillmentGroup(
  product: Pick<CustomerProduct, "isLocal" | "storeSlug" | "stockStatus" | "countryOfOrigin">,
): FulfillmentGroup {
  if (product.isLocal || product.storeSlug) return "local-mart";
  if (product.stockStatus === "ready") return "ready-stock";
  return "india-preorder";
}

export function groupDeliveryDays(group: FulfillmentGroup) {
  if (group === "local-mart") return { min: 3, max: 7 };
  if (group === "ready-stock") return { min: 2, max: 7 };
  return { min: 12, max: 28 };
}

export function estimateGroupedShippingMmk(options: {
  groups: FulfillmentGroup[];
  township?: string;
  internationalReadyStock?: boolean;
}): { group: FulfillmentGroup; shippingMmk: number }[] {
  const unique = [...new Set(options.groups)];
  const remoteTownships = new Set(["Maungdaw", "Buthidaung", "Manaung", "Gwa"]);
  const remoteFee =
    options.township && remoteTownships.has(options.township) ? 2000 : 0;

  return unique.map((group) => {
    const internationalReady =
      group === "ready-stock" && options.internationalReadyStock ? 4500 : 0;
    const base = group === "india-preorder" ? 7000 : 2500;
    return {
      group,
      shippingMmk: base + internationalReady + (group === "local-mart" ? 0 : remoteFee),
    };
  });
}

export function groupedShippingTotal(
  fees: { group: FulfillmentGroup; shippingMmk: number }[],
) {
  return fees.reduce((sum, fee) => sum + fee.shippingMmk, 0);
}
