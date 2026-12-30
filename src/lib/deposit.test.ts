import { describe, expect, it } from "vitest";
import { calculateDeposit, outstandingBalance } from "./deposit";

describe("deposit calculations", () => {
  it("calculates a 30% deposit", () => {
    const result = calculateDeposit({
      orderTotalMmk: 300000,
      depositEligible: true,
      depositPercent: 30,
      paymentPlan: "deposit",
    });
    expect(result.payNowMmk).toBe(90000);
    expect(result.remainingBalanceMmk).toBe(210000);
  });

  it("falls back to full payment when deposit is not selected", () => {
    const result = calculateDeposit({
      orderTotalMmk: 300000,
      depositEligible: true,
      depositPercent: 30,
      paymentPlan: "full",
    });
    expect(result.payNowMmk).toBe(300000);
    expect(result.remainingBalanceMmk).toBe(0);
  });

  it("computes outstanding balance", () => {
    expect(outstandingBalance(52000, 15600)).toBe(36400);
  });
});
