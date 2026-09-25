import { NextResponse } from "next/server";
import { buildOrder, validateCustomer } from "@/lib/customer";
import { parseOrderRequest } from "@/lib/draft";
import { persistOrder } from "@/lib/persist-order";
import { quoteCart } from "@/lib/pricing";
import { getCatalog } from "@/lib/products";

export const POST = async (request: Request) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseOrderRequest(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const customerError = validateCustomer(parsed.customer);
  if (customerError) return NextResponse.json({ error: customerError }, { status: 400 });

  const { products } = await getCatalog();
  const quoted = quoteCart(products, {
    lines: parsed.lines,
    discountCode: parsed.discountCode,
    shippingMethodId: parsed.shippingMethodId,
  });

  if (!quoted.ok) return NextResponse.json({ error: quoted.error }, { status: 400 });

  const order = buildOrder({
    id: parsed.id,
    trackingNumber: parsed.trackingNumber,
    customer: parsed.customer,
    quote: quoted.quote,
    payment: parsed.payment,
  });
  order.createdAt = parsed.createdAt;

  await persistOrder(order);
  return NextResponse.json({ ok: true, order });
};
