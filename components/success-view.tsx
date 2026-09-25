"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { solidButton } from "@/components/styles";
import { useHydrated } from "@/lib/use-hydrated";
import type { OrderRecord } from "@/lib/types";
import { useCartStore } from "@/store/cart-store";
import { pendingOrderKey, useOrderStore } from "@/store/order-store";

export const SuccessView = () => {
  const hydrated = useHydrated();
  const params = useSearchParams();
  const orders = useOrderStore((state) => state.orders);
  const addOrder = useOrderStore((state) => state.addOrder);
  const clear = useCartStore((state) => state.clear);
  const savedRedirect = useRef(false);
  const orderId = params.get("order");
  const failed = params.get("redirect_status") === "failed";
  const order = orders.find((item) => item.id === orderId);

  useEffect(() => {
    if (!hydrated || savedRedirect.current || failed) return;
    const raw = sessionStorage.getItem(pendingOrderKey);
    if (!raw) return;

    try {
      const pending = JSON.parse(raw) as OrderRecord;
      if (orderId && pending.id !== orderId) return;
      const paymentIntent = params.get("payment_intent");
      if (paymentIntent) {
        pending.payment = { provider: "stripe", paymentIntentId: paymentIntent };
      }
      savedRedirect.current = true;
      addOrder(pending);
      clear();
      sessionStorage.removeItem(pendingOrderKey);
      void fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pending),
      });
    } catch {
      sessionStorage.removeItem(pendingOrderKey);
    }
  }, [hydrated, failed, orderId, params, addOrder, clear]);

  if (!hydrated) {
    return <p className="px-5 py-20 text-sm text-muted lg:px-8">Confirming your order…</p>;
  }

  if (failed) {
    return (
      <div className="px-5 py-20 lg:px-8">
        <h1 className="font-serif text-5xl">The payment didn’t finish.</h1>
        <p className="mt-4 max-w-md text-muted">Your bag is still here. You can try the card again from checkout.</p>
        <Link href="/checkout" className={`${solidButton} mt-8`}>
          Return to checkout
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 py-16 lg:px-8 lg:py-24">
      <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Order placed</p>
      <h1 className="mt-3 max-w-xl font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl">
        It’s packed next.
      </h1>
      <p className="mt-5 max-w-md text-muted">
        {order
          ? `${order.id} is confirmed. A note is on its way to ${order.email}.`
          : "Your order is confirmed on this device."}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {order && (
          <Link href={`/orders/${order.id}`} className={solidButton}>
            Track {order.id}
          </Link>
        )}
        <Link href="/orders" className="inline-flex items-center rounded-full border border-ink/15 px-6 py-3 text-sm">
          Purchase history
        </Link>
      </div>
    </div>
  );
};
