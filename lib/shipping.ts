import type { ShippingMethodId } from "@/lib/types";

export type ShippingMethod = {
  id: ShippingMethodId;
  label: string;
  detail: string;
  price: number;
  freeOver: number | null;
};

export const freeShippingThreshold = 7500;

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    label: "Standard",
    detail: "4–6 business days",
    price: 600,
    freeOver: freeShippingThreshold,
  },
  {
    id: "express",
    label: "Express",
    detail: "1–2 business days",
    price: 1400,
    freeOver: null,
  },
];

export const findShippingMethod = (id: string) =>
  shippingMethods.find((method) => method.id === id) ?? null;
