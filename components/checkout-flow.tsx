"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type InputHTMLAttributes } from "react";
import { useRouter } from "next/navigation";
import { CheckoutPayment } from "@/components/checkout-payment";
import { eyebrowClass, fieldClass, ghostButton, solidButton } from "@/components/styles";
import { buildOrder, countries, emptyCustomer, validateCustomer } from "@/lib/customer";
import { formatMoney } from "@/lib/format";
import { availableStock } from "@/lib/inventory";
import { createOrderId, createTrackingNumber } from "@/lib/orders";
import { quoteCart } from "@/lib/pricing";
import { shippingMethods } from "@/lib/shipping";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/cn";
import type { CustomerDetails, Product, ShippingMethodId, StockSource } from "@/lib/types";
import { useCartStore } from "@/store/cart-store";
import { pendingOrderKey, useOrderStore } from "@/store/order-store";

const steps = [
  { id: "details", label: "Details" },
  { id: "delivery", label: "Delivery" },
  { id: "payment", label: "Payment" },
] as const;

type Step = (typeof steps)[number]["id"];

type CheckoutFlowProps = {
  products: Product[];
  stockSource: StockSource;
};

const Field = ({
  id,
  label,
  ...props
}: { id: string; label: string } & InputHTMLAttributes<HTMLInputElement>) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm">
      {label}
    </label>
    <input id={id} className={fieldClass} {...props} />
  </div>
);

export const CheckoutFlow = ({ products, stockSource }: CheckoutFlowProps) => {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const discountCode = useCartStore((state) => state.discountCode);
  const clear = useCartStore((state) => state.clear);
  const addOrder = useOrderStore((state) => state.addOrder);
  const orders = useOrderStore((state) => state.orders);

  const [orderId] = useState(createOrderId);
  const [trackingNumber] = useState(createTrackingNumber);
  const [step, setStep] = useState<Step>("details");
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer);
  const [shippingMethodId, setShippingMethodId] = useState<ShippingMethodId>("standard");
  const [error, setError] = useState<string | null>(null);

  const lines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const variant = product?.variants.find((entry) => entry.id === item.variantId);
    if (!product || !variant) return [];
    return [{ item, product, variant, stock: availableStock(variant, orders, stockSource) }];
  });

  const stockByVariant = Object.fromEntries(lines.map((line) => [line.variant.id, line.stock]));
  const quoted = quoteCart(products, {
    lines: lines.map((line) => line.item),
    discountCode,
    shippingMethodId,
    stockByVariant,
  });

  const payload = useMemo(
    () => ({
      orderId,
      email: customer.email.trim(),
      lines: items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
      })),
      discountCode,
      shippingMethodId,
    }),
    [orderId, customer.email, items, discountCode, shippingMethodId],
  );

  const updateCustomer = (key: keyof CustomerDetails, value: string) => {
    setCustomer((current) => ({ ...current, [key]: value }));
  };

  const handleDetails = () => {
    const message = validateCustomer(customer);
    if (message) {
      setError(message);
      return;
    }
    setError(null);
    setStep("delivery");
  };

  const handleDelivery = () => {
    if (!quoted.ok) {
      setError(quoted.error);
      return;
    }
    setError(null);
    setStep("payment");
  };

  const handlePaid = async (payment: { provider: "stripe" | "demo"; paymentIntentId: string | null }) => {
    if (!quoted.ok) return;
    const order = buildOrder({
      id: orderId,
      trackingNumber,
      customer,
      quote: quoted.quote,
      payment,
    });
    addOrder(order);
    sessionStorage.removeItem(pendingOrderKey);
    router.push(`/checkout/success?order=${order.id}`);
    clear();
    void fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
  };

  if (!hydrated) {
    return <p className="px-5 py-20 text-sm text-muted lg:px-8">Preparing checkout…</p>;
  }

  if (!lines.length) {
    return (
      <div className="px-5 py-20 lg:px-8">
        <h1 className="font-serif text-5xl">Nothing to check out.</h1>
        <Link href="/shop" className={`${solidButton} mt-8`}>
          Return to the shop
        </Link>
      </div>
    );
  }

  const stepIndex = steps.findIndex((item) => item.id === step);
  const orderDraft = quoted.ok
    ? buildOrder({
        id: orderId,
        trackingNumber,
        customer,
        quote: quoted.quote,
        payment: { provider: "demo", paymentIntentId: null },
      })
    : null;

  return (
    <div className="px-5 py-10 lg:px-8 lg:py-14">
      <p className={eyebrowClass}>Checkout</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">Delivery & payment</h1>
      <ol className="mt-8 flex flex-wrap gap-6" aria-label="Checkout progress">
        {steps.map((item, index) => (
          <li key={item.id} className="text-sm" aria-current={item.id === step ? "step" : undefined}>
            <span className={cn("mr-2 tabular-nums", index <= stepIndex ? "text-forest" : "text-muted")}>
              0{index + 1}
            </span>
            {item.label}
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          {error && (
            <p className="mb-6 rounded-2xl bg-sand px-4 py-3 text-sm text-clay-deep" role="alert">
              {error}
            </p>
          )}

          {step === "details" && (
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                handleDetails();
              }}
            >
              <div className="sm:col-span-2">
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  required
                  value={customer.email}
                  onChange={(event) => updateCustomer("email", event.target.value)}
                />
              </div>
              <Field
                id="first-name"
                label="First name"
                autoComplete="given-name"
                required
                value={customer.firstName}
                onChange={(event) => updateCustomer("firstName", event.target.value)}
              />
              <Field
                id="last-name"
                label="Last name"
                autoComplete="family-name"
                required
                value={customer.lastName}
                onChange={(event) => updateCustomer("lastName", event.target.value)}
              />
              <div className="sm:col-span-2">
                <Field
                  id="line1"
                  label="Address"
                  autoComplete="address-line1"
                  required
                  value={customer.line1}
                  onChange={(event) => updateCustomer("line1", event.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <Field
                  id="line2"
                  label="Apartment, suite (optional)"
                  autoComplete="address-line2"
                  value={customer.line2}
                  onChange={(event) => updateCustomer("line2", event.target.value)}
                />
              </div>
              <Field
                id="city"
                label="City"
                autoComplete="address-level2"
                required
                value={customer.city}
                onChange={(event) => updateCustomer("city", event.target.value)}
              />
              <Field
                id="region"
                label="State / region"
                autoComplete="address-level1"
                required
                value={customer.region}
                onChange={(event) => updateCustomer("region", event.target.value)}
              />
              <Field
                id="postal"
                label="Postal code"
                autoComplete="postal-code"
                required
                value={customer.postal}
                onChange={(event) => updateCustomer("postal", event.target.value)}
              />
              <div>
                <label htmlFor="country" className="mb-1.5 block text-sm">
                  Country
                </label>
                <select
                  id="country"
                  className={fieldClass}
                  autoComplete="country-name"
                  value={customer.country}
                  onChange={(event) => updateCustomer("country", event.target.value)}
                >
                  {countries.map((country) => (
                    <option key={country}>{country}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className={solidButton}>
                  Continue to delivery
                </button>
              </div>
            </form>
          )}

          {step === "delivery" && (
            <form
              className="grid gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                handleDelivery();
              }}
            >
              {shippingMethods.map((method) => {
                const preview = quoteCart(products, {
                  lines: lines.map((line) => line.item),
                  discountCode,
                  shippingMethodId: method.id,
                  stockByVariant,
                });
                const cost = preview.ok ? preview.quote.shippingCost : method.price;
                return (
                  <label
                    key={method.id}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-4 rounded-[1.3rem] border px-4 py-4",
                      shippingMethodId === method.id ? "border-forest bg-sage/60" : "border-ink/15",
                    )}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        className="mt-1"
                        checked={shippingMethodId === method.id}
                        onChange={() => setShippingMethodId(method.id)}
                      />
                      <span>
                        <span className="block text-sm">{method.label}</span>
                        <span className="block text-sm text-muted">{method.detail}</span>
                      </span>
                    </span>
                    <span className="text-sm tabular-nums">{cost === 0 ? "Free" : formatMoney(cost)}</span>
                  </label>
                );
              })}
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" className={ghostButton} onClick={() => setStep("details")}>
                  Back
                </button>
                <button type="submit" className={solidButton}>
                  Continue to payment
                </button>
              </div>
            </form>
          )}

          {step === "payment" && orderDraft && (
            <div>
              <CheckoutPayment payload={payload} orderDraft={orderDraft} onPaid={handlePaid} />
              <button type="button" className={`${ghostButton} mt-4`} onClick={() => setStep("delivery")}>
                Back
              </button>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-[1.6rem] bg-paper-raised p-6">
          <h2 className="font-serif text-2xl">Your ritual</h2>
          <ul className="mt-5 grid gap-4">
            {lines.map((line) => (
              <li key={line.variant.id} className="flex gap-3">
                <div className="relative size-16 overflow-hidden rounded-xl bg-sand">
                  {line.product.images[0] && (
                    <Image src={line.product.images[0]} alt="" fill sizes="64px" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{line.product.name}</p>
                  <p className="text-xs text-muted">
                    {line.variant.label} · {line.item.quantity}
                  </p>
                </div>
                <p className="text-sm tabular-nums">{formatMoney(line.variant.price * line.item.quantity)}</p>
              </li>
            ))}
          </ul>
          {quoted.ok ? (
            <dl className="mt-5 grid gap-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatMoney(quoted.quote.subtotal)}</dd>
              </div>
              {quoted.quote.discount > 0 && (
                <div className="flex justify-between text-forest">
                  <dt>{quoted.quote.discountCode}</dt>
                  <dd className="tabular-nums">−{formatMoney(quoted.quote.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>{quoted.quote.shippingLabel}</dt>
                <dd>{quoted.quote.shippingCost === 0 ? "Free" : formatMoney(quoted.quote.shippingCost)}</dd>
              </div>
              <div className="flex justify-between text-base">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(quoted.quote.total)}</dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 text-sm text-clay-deep">{quoted.error}</p>
          )}
        </aside>
      </div>
    </div>
  );
};
