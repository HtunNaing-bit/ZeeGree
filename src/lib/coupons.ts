export const DEMO_COUPONS: Record<string, { percent: number; label: string }> = {
  ZEGREE10: { percent: 10, label: "Demo 10% off" },
  LOCAL5: { percent: 5, label: "Demo local products 5% off" },
};

export function couponDiscountMmk(code: string, subtotalMmk: number) {
  const coupon = DEMO_COUPONS[code.trim().toUpperCase()];
  if (!coupon) return 0;
  return Math.round((subtotalMmk * coupon.percent) / 100);
}
