export const REQUEST_STATUSES = [
  "submitted",
  "under-review",
  "quotation-ready",
  "awaiting-confirmation",
  "deposit-required",
  "purchased",
  "unavailable",
  "cancelled",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export type RequestMarketplace = "amazon-in" | "flipkart" | "meesho";

const HOSTS: Record<RequestMarketplace, string[]> = {
  "amazon-in": ["amazon.in", "www.amazon.in"],
  flipkart: ["flipkart.com", "www.flipkart.com", "dl.flipkart.com"],
  meesho: ["meesho.com", "www.meesho.com"],
};

export type ProductRequestQuote = {
  productName: string;
  productPriceMmk: number;
  estimatedShippingMmk: number;
  estimatedTotalMmk: number;
  requiredDepositMmk: number;
  remainingBalanceMmk: number;
  estimatedDelivery: string;
  expiresAt: string;
};

export type ProductRequest = {
  id: string;
  createdAt: string;
  status: RequestStatus;
  marketplace?: RequestMarketplace;
  sourceUrl?: string;
  productName: string;
  imageName?: string;
  imagePreview?: string;
  preferredSize?: string;
  preferredColor?: string;
  quantity: number;
  instructions?: string;
  targetBudgetMmk?: number;
  quote?: ProductRequestQuote;
};

export function detectMarketplace(url: string): RequestMarketplace | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    for (const [marketplace, hosts] of Object.entries(HOSTS) as [RequestMarketplace, string[]][]) {
      if (hosts.includes(host)) return marketplace;
    }
    return null;
  } catch {
    return null;
  }
}

export function validateRequestUrl(url: string) {
  const trimmed = url.trim();
  if (!trimmed) return { ok: true as const, marketplace: undefined };
  const marketplace = detectMarketplace(trimmed);
  if (!marketplace) {
    return {
      ok: false as const,
      error: "invalid-url" as const,
    };
  }
  return { ok: true as const, marketplace };
}

export const demoProductRequests: ProductRequest[] = [
  {
    id: "req_demo_quote",
    createdAt: "2026-12-28",
    status: "quotation-ready",
    marketplace: "amazon-in",
    sourceUrl: "https://www.amazon.in/dp/DEMOQUOTE1",
    productName: "Noise cancelling over-ear headphones",
    preferredColor: "Black",
    quantity: 1,
    targetBudgetMmk: 180000,
    quote: {
      productName: "Noise cancelling over-ear headphones",
      productPriceMmk: 165000,
      estimatedShippingMmk: 12000,
      estimatedTotalMmk: 177000,
      requiredDepositMmk: 53100,
      remainingBalanceMmk: 123900,
      estimatedDelivery: "2027-01-22",
      expiresAt: "2027-01-04",
    },
  },
];
