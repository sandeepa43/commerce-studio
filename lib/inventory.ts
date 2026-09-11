import type { OrderRecord, Product, StockSource, Variant } from "@/lib/types";

export const reservedQuantity = (orders: OrderRecord[], variantId: string) =>
  orders.reduce(
    (sum, order) =>
      sum +
      order.items
        .filter((item) => item.variantId === variantId)
        .reduce((lineSum, item) => lineSum + item.quantity, 0),
    0,
  );

export const availableStock = (
  variant: Variant,
  orders: OrderRecord[],
  source: StockSource,
) => {
  if (source === "supabase") return Math.max(0, variant.stock);
  return Math.max(0, variant.stock - reservedQuantity(orders, variant.id));
};

export const productAvailability = (
  product: Product,
  orders: OrderRecord[],
  source: StockSource,
) => product.variants.reduce((sum, variant) => sum + availableStock(variant, orders, source), 0);

export const stockLabel = (stock: number) => {
  if (stock <= 0) return "Sold out";
  if (stock <= 5) return `Only ${stock} left`;
  return `${stock} in stock`;
};
