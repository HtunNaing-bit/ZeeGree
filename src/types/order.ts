export const ORDER_STATUSES = [
  "awaiting-payment",
  "pending-verification",
  "processing",
  "in-transit",
  "ready-for-delivery",
  "delivered",
  "cancelled",
  "returns",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type OrderKind = "international" | "local";

export type PaymentPlan = "full" | "deposit";

export type PaymentMethodId =
  | "arakha-pay"
  | "kbzpay"
  | "wavepay"
  | "aya-pay"
  | "bank-transfer"
  | "cod";

export type PaymentVerificationStatus =
  | "unpaid"
  | "pending"
  | "verified"
  | "rejected"
  | "refund-pending"
  | "refunded";

export type OrderItem = {
  productId: string;
  slug: string;
  nameEn: string;
  nameMy: string;
  image: string;
  quantity: number;
  unitPriceMmk: number;
  color?: string;
  size?: string;
};

export type TimelineStep = {
  id: string;
  labelKey: string;
  completed: boolean;
  current: boolean;
  at?: string;
};

export type DemoOrder = {
  id: string;
  orderNumber: string;
  kind: OrderKind;
  status: OrderStatus;
  items: OrderItem[];
  subtotalMmk: number;
  shippingMmk: number;
  discountMmk: number;
  totalMmk: number;
  depositPaidMmk: number;
  outstandingMmk: number;
  paymentPlan: PaymentPlan;
  paymentMethod: PaymentMethodId;
  paymentStatus: PaymentVerificationStatus;
  address: {
    fullName: string;
    phone: string;
    township: string;
    ward: string;
    detailedAddress: string;
    landmark?: string;
  };
  estimatedDelivery: string;
  createdAt: string;
  timeline: TimelineStep[];
};
