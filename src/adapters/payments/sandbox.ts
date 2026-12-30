import type { PaymentMethodId } from "@/types/order";
import type { PaymentProviderAdapter } from "./types";

function adapter(
  id: PaymentMethodId,
  displayName: string,
  accountNumber: string,
  extras?: Partial<PaymentProviderAdapter>,
): PaymentProviderAdapter {
  return {
    id,
    supportsDeposit: id !== "cod",
    supportsCod: id === "cod",
    getSandboxAccount: () => ({
      method: id,
      displayName,
      sandboxAccountName: "ZeeGree DEMO ONLY",
      sandboxAccountNumber: accountNumber,
      instructionsKey: `payment.instructions.${id}`,
    }),
    ...extras,
  };
}

export const paymentAdapters: PaymentProviderAdapter[] = [
  adapter("arakha-pay", "ArakhaPay", "DEMO-ARAKHA-0001", { recommended: true }),
  adapter("kbzpay", "KBZPay", "DEMO-KBZ-0002"),
  adapter("wavepay", "WavePay", "DEMO-WAVE-0003"),
  adapter("aya-pay", "AYA Pay", "DEMO-AYA-0004"),
  adapter("bank-transfer", "Bank Transfer", "DEMO-BANK-0005"),
  adapter("cod", "Cash on Delivery", "DEMO-COD-NONE", {
    supportsDeposit: false,
    supportsCod: true,
  }),
];

export function getPaymentAdapter(id: PaymentMethodId) {
  return paymentAdapters.find((adapter) => adapter.id === id);
}
