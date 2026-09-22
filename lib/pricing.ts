import { describeDiscount } from "@/lib/discounts";
import { findShippingMethod } from "@/lib/shipping";
import type { CartLineInput, Product, Quote, QuoteLine, ShippingMethodId } from "@/lib/types";

export type QuoteInput = {
  lines: CartLineInput[];
  discountCode?: string | null;
  shippingMethodId: string;
  stockByVariant?: Record<string, number>;
};

export const quoteCart = (
  products: Product[],
  input: QuoteInput,
): { ok: true; quote: Quote } | { ok: false; error: string } => {
  if (!input.lines.length) return { ok: false, error: "Your bag is empty." };

  const lines: QuoteLine[] = [];

  for (const line of input.lines) {
    const product = products.find((item) => item.id === line.productId);
    const variant = product?.variants.find((item) => item.id === line.variantId);

    if (!product || !variant) {
      return { ok: false, error: "A product in your bag is no longer available." };
    }

    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      return { ok: false, error: "Quantity has to be at least 1." };
    }

    const stock = input.stockByVariant?.[variant.id] ?? variant.stock;
    if (line.quantity > stock) {
      const left = stock === 0 ? "is sold out" : `only has ${stock} left`;
      return { ok: false, error: `${product.name} (${variant.label}) ${left}.` };
    }

    lines.push({
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      variantLabel: variant.label,
      image: product.images[0] ?? "",
      sku: variant.sku,
      quantity: line.quantity,
      unitPrice: variant.price,
      lineTotal: variant.price * line.quantity,
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const discount = describeDiscount(subtotal, input.discountCode);
  if (!discount.ok) return discount;

  const method = findShippingMethod(input.shippingMethodId);
  if (!method) return { ok: false, error: "Choose a delivery method." };

  let shippingCost = method.price;
  if (method.freeOver !== null && subtotal >= method.freeOver) shippingCost = 0;
  if (discount.freeShipping) shippingCost = 0;

  const total = subtotal - discount.discount + shippingCost;

  return {
    ok: true,
    quote: {
      lines,
      subtotal,
      discount: discount.discount,
      discountCode: discount.code,
      discountLabel: discount.label,
      shippingMethodId: method.id as ShippingMethodId,
      shippingLabel: method.label,
      shippingDetail: method.detail,
      shippingCost,
      total,
    },
  };
};
