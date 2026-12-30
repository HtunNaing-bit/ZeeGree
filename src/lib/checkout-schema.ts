import { z } from "zod";

export const myanmarPhone = /^09\d{7,9}$/;

export const addressSchema = z.object({
  fullName: z.string().trim().min(2),
  phone: z.string().trim().regex(myanmarPhone),
  alternativePhone: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || myanmarPhone.test(value)),
  state: z.string().trim().min(2),
  township: z.string().trim().min(2),
  ward: z.string().trim().min(1),
  detailedAddress: z.string().trim().min(6),
  landmark: z.string().trim().optional(),
  instructions: z.string().trim().optional(),
});

export const checkoutSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(2),
    phone: z.string().trim().regex(myanmarPhone),
    email: z.string().trim().email().optional().or(z.literal("")),
  }),
  address: addressSchema,
  deliveryMethod: z.enum(["standard", "express", "pickup"]),
  paymentMethod: z.enum([
    "arakha-pay",
    "kbzpay",
    "wavepay",
    "aya-pay",
    "bank-transfer",
    "cod",
  ]),
  paymentPlan: z.enum(["full", "deposit"]),
});

export type AddressInput = z.infer<typeof addressSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
