import { createClient } from "@supabase/supabase-js";
import type { OrderRecord } from "@/lib/types";

const getAdmin = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
};

export const persistOrder = async (order: OrderRecord) => {
  const supabase = getAdmin();
  if (!supabase) return { stored: false as const };

  const { data: existing, error: lookupError } = await supabase
    .from("orders")
    .select("id")
    .eq("id", order.id)
    .maybeSingle();

  if (lookupError) return { stored: false as const };

  if (!existing) {
    const { error } = await supabase.from("orders").insert({
      id: order.id,
      email: order.email,
      created_at: order.createdAt,
      status: order.status,
      tracking_number: order.trackingNumber,
      subtotal: order.subtotal,
      discount: order.discount,
      shipping_cost: order.shippingCost,
      total: order.total,
      discount_code: order.discountCode,
      shipping: {
        methodId: order.shippingMethodId,
        label: order.shippingLabel,
        detail: order.shippingDetail,
        customer: order.customer,
      },
      payment: order.payment,
    });

    if (error) return { stored: false as const };

    const { error: itemError } = await supabase.from("order_items").insert(
      order.items.map((item) => ({
        order_id: order.id,
        product_id: item.productId,
        variant_id: item.variantId,
        name: item.name,
        variant_label: item.variantLabel,
        sku: item.sku,
        quantity: item.quantity,
        unit_price: item.unitPrice,
        image: item.image,
      })),
    );

    if (itemError) return { stored: false as const };

    for (const item of order.items) {
      const { data: variant } = await supabase
        .from("variants")
        .select("stock")
        .eq("id", item.variantId)
        .maybeSingle();

      if (variant && typeof variant.stock === "number") {
        await supabase
          .from("variants")
          .update({ stock: Math.max(0, variant.stock - item.quantity) })
          .eq("id", item.variantId);
      }
    }

    return { stored: true as const };
  }

  await supabase
    .from("orders")
    .update({
      status: order.status,
      payment: order.payment,
    })
    .eq("id", order.id);

  return { stored: true as const };
};

export const markOrderPaid = async (orderId: string, paymentIntentId: string) => {
  const supabase = getAdmin();
  if (!supabase) return;

  const { data } = await supabase.from("orders").select("payment").eq("id", orderId).maybeSingle();
  if (!data) return;

  const payment =
    data.payment && typeof data.payment === "object"
      ? { ...(data.payment as Record<string, unknown>), provider: "stripe", paymentIntentId }
      : { provider: "stripe", paymentIntentId };

  await supabase.from("orders").update({ status: "packed", payment }).eq("id", orderId);
};
