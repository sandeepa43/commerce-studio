import type { CartLineInput, CustomerDetails, OrderRecord } from "@/lib/types";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object";

const isLine = (value: unknown): value is CartLineInput => {
  if (!isRecord(value)) return false;
  return (
    typeof value.productId === "string" &&
    typeof value.variantId === "string" &&
    typeof value.quantity === "number"
  );
};

export const parseCheckoutRequest = (value: unknown) => {
  if (!isRecord(value) || !Array.isArray(value.lines) || typeof value.shippingMethodId !== "string") {
    return { ok: false as const, error: "The checkout request is incomplete." };
  }

  const lines = value.lines.filter(isLine);
  if (!lines.length || lines.length !== value.lines.length) {
    return { ok: false as const, error: "The bag couldn’t be read." };
  }

  return {
    ok: true as const,
    lines,
    discountCode: typeof value.discountCode === "string" ? value.discountCode : null,
    shippingMethodId: value.shippingMethodId,
    email: typeof value.email === "string" ? value.email : "",
    orderId: typeof value.orderId === "string" ? value.orderId : "",
  };
};

const isCustomer = (value: unknown): value is CustomerDetails => {
  if (!isRecord(value)) return false;
  return (
    typeof value.email === "string" &&
    typeof value.firstName === "string" &&
    typeof value.lastName === "string" &&
    typeof value.line1 === "string" &&
    typeof value.line2 === "string" &&
    typeof value.city === "string" &&
    typeof value.region === "string" &&
    typeof value.postal === "string" &&
    typeof value.country === "string"
  );
};

export const parseOrderRequest = (value: unknown) => {
  if (!isRecord(value) || typeof value.id !== "string" || typeof value.trackingNumber !== "string") {
    return { ok: false as const, error: "The order is incomplete." };
  }
  if (!isCustomer(value.customer) || !Array.isArray(value.items)) {
    return { ok: false as const, error: "The order is incomplete." };
  }

  const lines = value.items.filter(isLine);
  if (!lines.length) return { ok: false as const, error: "The order has no items." };

  const payment = isRecord(value.payment) ? value.payment : null;
  const provider = payment?.provider === "stripe" ? "stripe" : "demo";

  return {
    ok: true as const,
    id: value.id,
    trackingNumber: value.trackingNumber,
    createdAt: typeof value.createdAt === "string" ? value.createdAt : new Date().toISOString(),
    customer: value.customer,
    lines,
    discountCode: typeof value.discountCode === "string" ? value.discountCode : null,
    shippingMethodId: typeof value.shippingMethodId === "string" ? value.shippingMethodId : "standard",
    payment: {
      provider,
      paymentIntentId: typeof payment?.paymentIntentId === "string" ? payment.paymentIntentId : null,
    } satisfies OrderRecord["payment"],
  };
};
