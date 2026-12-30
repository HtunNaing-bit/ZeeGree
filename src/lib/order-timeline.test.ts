import { describe, expect, it } from "vitest";
import { buildOrderTimeline } from "./order-timeline";

describe("order timeline", () => {
  it("includes the remaining balance step for international deposit orders", () => {
    const timeline = buildOrderTimeline({
      kind: "international",
      paymentPlan: "deposit",
      createdAt: "2026-12-29",
    });
    expect(timeline.map((step) => step.id)).toContain("balance");
    expect(timeline[0]?.current).toBe(true);
  });

  it("uses the local timeline for local orders", () => {
    const timeline = buildOrderTimeline({
      kind: "local",
      paymentPlan: "full",
      createdAt: "2026-12-29",
    });
    expect(timeline.map((step) => step.id)).toEqual([
      "placed",
      "payment",
      "preparing",
      "out",
      "delivered",
    ]);
  });
});
