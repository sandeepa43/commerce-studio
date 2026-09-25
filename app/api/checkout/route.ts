import { NextResponse } from "next/server";
import { parseCheckoutRequest } from "@/lib/draft";
import { getCatalog } from "@/lib/products";
import { quoteCart } from "@/lib/pricing";
import { getStripe } from "@/lib/stripe";

export const POST = async (request: Request) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseCheckoutRequest(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const { products } = await getCatalog();
  const quoted = quoteCart(products, {
    lines: parsed.lines,
    discountCode: parsed.discountCode,
    shippingMethodId: parsed.shippingMethodId,
  });

  if (!quoted.ok) return NextResponse.json({ error: quoted.error }, { status: 400 });
  if (quoted.quote.total < 50) {
    return NextResponse.json({ error: "This order is too small to charge." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe || !process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
    return NextResponse.json({ demo: true, quote: quoted.quote });
  }

  const intent = await stripe.paymentIntents.create({
    amount: quoted.quote.total,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
    receipt_email: parsed.email || undefined,
    metadata: {
      orderId: parsed.orderId,
      email: parsed.email,
    },
  });

  return NextResponse.json({
    demo: false,
    clientSecret: intent.client_secret,
    paymentIntentId: intent.id,
    quote: quoted.quote,
  });
};
