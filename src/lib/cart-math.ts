import { assertIntegerMmk } from "./money";

export type CartLineInput = {
  unitPriceMmk: number;
  quantity: number;
  selected: boolean;
};

export type CartTotals = {
  itemCount: number;
  selectedCount: number;
  subtotalMmk: number;
  discountMmk: number;
  shippingMmk: number;
  totalMmk: number;
};

export function lineTotal(unitPriceMmk: number, quantity: number): number {
  assertIntegerMmk(unitPriceMmk);
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error("quantity must be a non-negative integer");
  }
  return unitPriceMmk * quantity;
}

export function calculateCartTotals(options: {
  lines: CartLineInput[];
  discountMmk?: number;
  shippingMmk?: number;
}): CartTotals {
  const discountMmk = options.discountMmk ?? 0;
  const shippingMmk = options.shippingMmk ?? 0;
  assertIntegerMmk(discountMmk, "discountMmk");
  assertIntegerMmk(shippingMmk, "shippingMmk");

  const selected = options.lines.filter((line) => line.selected);
  const subtotalMmk = selected.reduce(
    (sum, line) => sum + lineTotal(line.unitPriceMmk, line.quantity),
    0,
  );
  const appliedDiscount = Math.min(discountMmk, subtotalMmk);
  const totalMmk = Math.max(0, subtotalMmk - appliedDiscount + shippingMmk);

  return {
    itemCount: options.lines.reduce((sum, line) => sum + line.quantity, 0),
    selectedCount: selected.reduce((sum, line) => sum + line.quantity, 0),
    subtotalMmk,
    discountMmk: appliedDiscount,
    shippingMmk,
    totalMmk,
  };
}

export function estimateShippingMmk(options: {
  selectedCount: number;
  hasInternational: boolean;
  township?: string;
}): number {
  if (options.selectedCount === 0) return 0;
  const localFee = 2500;
  const internationalFee = options.hasInternational ? 4500 : 0;
  const remoteTownships = new Set(["Maungdaw", "Buthidaung", "Manaung", "Gwa"]);
  const remoteFee =
    options.township && remoteTownships.has(options.township) ? 2000 : 0;
  return localFee + internationalFee + remoteFee;
}

export function updateQuantity(current: number, next: number, max: number) {
  if (!Number.isInteger(next)) return current;
  if (next < 1) return 1;
  return Math.min(next, Math.max(1, max));
}
