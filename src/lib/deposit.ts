import { assertIntegerMmk, percentOf } from "./money";

export type DepositBreakdown = {
  orderTotalMmk: number;
  depositEligible: boolean;
  depositPercent: number;
  payNowMmk: number;
  remainingBalanceMmk: number;
  paymentPlan: "full" | "deposit";
};

export function calculateDeposit(options: {
  orderTotalMmk: number;
  depositEligible: boolean;
  depositPercent: number;
  paymentPlan: "full" | "deposit";
}): DepositBreakdown {
  const orderTotalMmk = assertIntegerMmk(options.orderTotalMmk, "orderTotalMmk");
  const useDeposit =
    options.paymentPlan === "deposit" &&
    options.depositEligible &&
    options.depositPercent > 0 &&
    options.depositPercent < 100;

  if (!useDeposit) {
    return {
      orderTotalMmk,
      depositEligible: options.depositEligible,
      depositPercent: options.depositPercent,
      payNowMmk: orderTotalMmk,
      remainingBalanceMmk: 0,
      paymentPlan: "full",
    };
  }

  const payNowMmk = percentOf(orderTotalMmk, options.depositPercent);
  return {
    orderTotalMmk,
    depositEligible: true,
    depositPercent: options.depositPercent,
    payNowMmk,
    remainingBalanceMmk: orderTotalMmk - payNowMmk,
    paymentPlan: "deposit",
  };
}

export function outstandingBalance(orderTotalMmk: number, paidMmk: number) {
  assertIntegerMmk(orderTotalMmk);
  assertIntegerMmk(paidMmk);
  return Math.max(0, orderTotalMmk - paidMmk);
}
