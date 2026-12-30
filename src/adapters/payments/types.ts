import type { PaymentMethodId } from "@/types/order";

export type PaymentProviderAccount = {
  method: PaymentMethodId;
  displayName: string;
  sandboxAccountName: string;
  sandboxAccountNumber: string;
  instructionsKey: string;
};

export type PaymentProviderAdapter = {
  id: PaymentMethodId;
  recommended?: boolean;
  supportsDeposit: boolean;
  supportsCod: boolean;
  getSandboxAccount: () => PaymentProviderAccount;
};

export const SANDBOX_PAYMENT_NOTICE =
  "Sandbox demonstration only. These destinations are not real payment accounts.";
