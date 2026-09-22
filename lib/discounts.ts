import { formatMoney } from "@/lib/format";

export type Promotion = {
  code: string;
  label: string;
  detail: string;
  type: "percent" | "shipping";
  amount: number;
  minSubtotal: number;
};

export const promotions: Promotion[] = [
  {
    code: "WELCOME15",
    label: "15% off",
    detail: "15% off your first ritual",
    type: "percent",
    amount: 15,
    minSubtotal: 0,
  },
  {
    code: "GLOW20",
    label: "20% off over $80",
    detail: "20% off orders over $80",
    type: "percent",
    amount: 20,
    minSubtotal: 8000,
  },
  {
    code: "ORRIS10",
    label: "10% off",
    detail: "10% off the house",
    type: "percent",
    amount: 10,
    minSubtotal: 0,
  },
  {
    code: "FREESHIP",
    label: "Free shipping",
    detail: "Complimentary shipping",
    type: "shipping",
    amount: 100,
    minSubtotal: 0,
  },
];

export const findPromotion = (code: string | null | undefined) => {
  if (!code) return null;
  return promotions.find((promotion) => promotion.code === code.trim().toUpperCase()) ?? null;
};

export const describeDiscount = (
  subtotal: number,
  code: string | null | undefined,
): { ok: true; discount: number; freeShipping: boolean; code: string | null; label: string | null } | { ok: false; error: string } => {
  if (!code?.trim()) {
    return { ok: true, discount: 0, freeShipping: false, code: null, label: null };
  }

  const promotion = findPromotion(code);
  if (!promotion) return { ok: false, error: "That code isn’t valid." };

  if (subtotal < promotion.minSubtotal) {
    return {
      ok: false,
      error: `${promotion.code} applies to orders over ${formatMoney(promotion.minSubtotal)}.`,
    };
  }

  if (promotion.type === "shipping") {
    return {
      ok: true,
      discount: 0,
      freeShipping: true,
      code: promotion.code,
      label: promotion.label,
    };
  }

  return {
    ok: true,
    discount: Math.round((subtotal * promotion.amount) / 100),
    freeShipping: false,
    code: promotion.code,
    label: promotion.label,
  };
};
