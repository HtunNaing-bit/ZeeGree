import type { OrderKind, PaymentPlan, TimelineStep } from "@/types/order";

const internationalSteps = [
  ["placed", "timeline.placed"],
  ["deposit", "timeline.depositVerified"],
  ["purchasing", "timeline.purchasing"],
  ["india", "timeline.indiaWarehouse"],
  ["transit", "timeline.inTransit"],
  ["local", "timeline.localWarehouse"],
  ["balance", "timeline.remainingDue"],
  ["out", "timeline.outForDelivery"],
  ["delivered", "timeline.delivered"],
] as const;

const localSteps = [
  ["placed", "timeline.placed"],
  ["payment", "timeline.paymentConfirmed"],
  ["preparing", "timeline.preparing"],
  ["out", "timeline.outForDelivery"],
  ["delivered", "timeline.delivered"],
] as const;

export function buildOrderTimeline(options: {
  kind: OrderKind;
  paymentPlan: PaymentPlan;
  createdAt: string;
}): TimelineStep[] {
  const steps =
    options.kind === "international"
      ? internationalSteps.filter(
          ([id]) => id !== "balance" || options.paymentPlan === "deposit",
        )
      : localSteps;

  return steps.map(([id, labelKey], index) => ({
    id,
    labelKey,
    completed: index === 0,
    current: index === 0,
    at: index === 0 ? options.createdAt : undefined,
  }));
}
