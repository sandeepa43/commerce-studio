"use client";

import Image from "next/image";
import Link from "next/link";
import { OrderTimeline } from "@/components/order-timeline";
import { eyebrowClass, solidButton } from "@/components/styles";
import { deliveryDate } from "@/lib/orders";
import { formatDate, formatMoney } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";
import type { OrderRecord } from "@/lib/types";
import { useOrderStore } from "@/store/order-store";

const statusLabel: Record<OrderRecord["status"], string> = {
  paid: "Paid",
  packed: "Being packed",
  shipped: "Shipped",
  delivered: "Delivered",
};

export const OrdersView = ({ focusId }: { focusId?: string }) => {
  const hydrated = useHydrated();
  const orders = useOrderStore((state) => state.orders);
  const order = focusId ? orders.find((item) => item.id === focusId) : null;

  if (!hydrated) {
    return <p className="px-5 py-20 text-sm text-muted lg:px-8">Looking up orders on this device…</p>;
  }

  if (focusId) {
    if (!order) {
      return (
        <div className="px-5 py-20 lg:px-8">
          <h1 className="font-serif text-5xl">We can’t find {focusId}.</h1>
          <p className="mt-4 max-w-md text-muted">
            Orders placed in this browser stay on this device. If you checked out elsewhere, they won’t be in this list.
          </p>
          <Link href="/orders" className={`${solidButton} mt-8`}>
            All orders
          </Link>
        </div>
      );
    }

    const arrival = deliveryDate(order.createdAt, order.shippingMethodId);

    return (
      <div className="px-5 py-10 lg:px-8 lg:py-14">
        <p className={eyebrowClass}>Tracking</p>
        <h1 className="mt-2 font-serif text-5xl tracking-tight">{order.id}</h1>
        <p className="mt-3 text-sm text-muted">
          {statusLabel[order.status]} · placed {formatDate(order.createdAt)}
        </p>
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <OrderTimeline status={order.status} />
            <dl className="mt-8 grid gap-3 text-sm">
              <div>
                <dt className="text-muted">Tracking number</dt>
                <dd className="mt-1 font-mono text-sm">{order.trackingNumber}</dd>
              </div>
              <div>
                <dt className="text-muted">Estimated arrival</dt>
                <dd className="mt-1">{formatDate(arrival)}</dd>
              </div>
              <div>
                <dt className="text-muted">Ship to</dt>
                <dd className="mt-1">
                  {order.customer.firstName} {order.customer.lastName}
                  <br />
                  {order.customer.line1}
                  {order.customer.line2 ? `, ${order.customer.line2}` : ""}
                  <br />
                  {order.customer.city}, {order.customer.region} {order.customer.postal}
                  <br />
                  {order.customer.country}
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <ul className="grid gap-4">
              {order.items.map((item) => (
                <li key={item.variantId} className="flex gap-4 border-t border-line pt-4">
                  <div className="relative size-16 overflow-hidden rounded-xl bg-sand">
                    {item.image && <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />}
                  </div>
                  <div className="flex-1">
                    <p>{item.name}</p>
                    <p className="text-sm text-muted">
                      {item.variantLabel} · {item.quantity}
                    </p>
                  </div>
                  <p className="tabular-nums">{formatMoney(item.lineTotal)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-6 grid gap-2 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatMoney(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between">
                  <dt>{order.discountCode}</dt>
                  <dd className="tabular-nums">−{formatMoney(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>{order.shippingLabel}</dt>
                <dd>{order.shippingCost === 0 ? "Free" : formatMoney(order.shippingCost)}</dd>
              </div>
              <div className="flex justify-between text-base">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(order.total)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted">
              Paid with {order.payment.provider === "stripe" ? "Stripe test mode" : "demo checkout"}
              {order.payment.paymentIntentId ? ` · ${order.payment.paymentIntentId}` : ""}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 py-10 lg:px-8 lg:py-14">
      <p className={eyebrowClass}>History</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">Orders</h1>
      {orders.length ? (
        <ul className="mt-10 grid gap-4">
          {orders.map((item) => (
            <li key={item.id}>
              <Link
                href={`/orders/${item.id}`}
                className="grid gap-3 rounded-[1.4rem] border border-line px-5 py-5 transition hover:border-forest sm:grid-cols-[1fr_auto_auto]"
              >
                <span>
                  <span className="block font-serif text-2xl">{item.id}</span>
                  <span className="mt-1 block text-sm text-muted">{formatDate(item.createdAt)}</span>
                </span>
                <span className="text-sm">{statusLabel[item.status]}</span>
                <span className="tabular-nums">{formatMoney(item.total)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 max-w-md">
          <p className="text-muted">No orders on this device yet. A completed checkout will show up here with a tracking number.</p>
          <Link href="/shop" className={`${solidButton} mt-8`}>
            Shop the house
          </Link>
        </div>
      )}
    </div>
  );
};
