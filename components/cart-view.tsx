"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Recommendations } from "@/components/recommendations";
import { QuantityStepper } from "@/components/quantity-stepper";
import { eyebrowClass, fieldClass, solidButton } from "@/components/styles";
import { describeDiscount } from "@/lib/discounts";
import { formatMoney } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";
import { availableStock } from "@/lib/inventory";
import { quoteCart } from "@/lib/pricing";
import { freeShippingThreshold } from "@/lib/shipping";
import type { Product, StockSource } from "@/lib/types";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";

type CartViewProps = {
  products: Product[];
  stockSource: StockSource;
};

export const CartView = ({ products, stockSource }: CartViewProps) => {
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const discountCode = useCartStore((state) => state.discountCode);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const setDiscountCode = useCartStore((state) => state.setDiscountCode);
  const orders = useOrderStore((state) => state.orders);
  const [code, setCode] = useState("");
  const [codeMessage, setCodeMessage] = useState<string | null>(null);

  if (!hydrated) {
    return <p className="px-5 py-20 text-sm text-muted lg:px-8">Opening your bag…</p>;
  }

  const lines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const variant = product?.variants.find((entry) => entry.id === item.variantId);
    if (!product || !variant) return [];
    return [{ item, product, variant, stock: availableStock(variant, orders, stockSource) }];
  });

  const stockByVariant = Object.fromEntries(lines.map((line) => [line.variant.id, line.stock]));
  const quoted = quoteCart(products, {
    lines: lines.map((line) => ({
      productId: line.product.id,
      variantId: line.variant.id,
      quantity: line.item.quantity,
    })),
    discountCode,
    shippingMethodId: "standard",
    stockByVariant,
  });

  const subtotal = lines.reduce((sum, line) => sum + line.variant.price * line.item.quantity, 0);
  const remaining = freeShippingThreshold - subtotal;
  const anchors = lines.map((line) => line.product);

  const handleApplyCode = () => {
    const result = describeDiscount(subtotal, code);
    if (!result.ok) {
      setCodeMessage(result.error);
      return;
    }
    setDiscountCode(result.code);
    setCode("");
    setCodeMessage(result.code ? `${result.code} applied.` : null);
  };

  const handleRemoveCode = () => setDiscountCode(null);

  if (!lines.length) {
    return (
      <div className="px-5 py-20 lg:px-8">
        <p className={eyebrowClass}>Bag</p>
        <h1 className="mt-3 font-serif text-5xl">Your bag is empty.</h1>
        <p className="mt-4 max-w-md text-muted">The house is twelve products. Start with the serum, or the morning set.</p>
        <Link href="/shop" className={`${solidButton} mt-8`}>
          Shop the house
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 py-10 lg:px-8 lg:py-14">
      <p className={eyebrowClass}>Bag</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">Your bag</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
        <ul className="grid gap-6">
          {lines.map((line) => {
            const over = line.item.quantity > line.stock;
            return (
              <li key={line.variant.id} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line pt-6">
                <Link href={`/product/${line.product.slug}`} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                  {line.product.images[0] && (
                    <Image
                      src={line.product.images[0]}
                      alt=""
                      fill
                      sizes="104px"
                      className="object-cover"
                    />
                  )}
                </Link>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/product/${line.product.slug}`} className="font-serif text-2xl hover:text-forest">
                        {line.product.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted">{line.variant.label}</p>
                    </div>
                    <p className="tabular-nums">{formatMoney(line.variant.price * line.item.quantity)}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <QuantityStepper
                      value={line.item.quantity}
                      max={Math.max(line.stock, line.item.quantity)}
                      onChange={(value) => updateQuantity(line.variant.id, value, line.stock)}
                      label={`Quantity for ${line.product.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(line.variant.id)}
                      className="text-sm text-muted underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                  {over && (
                    <p className="mt-3 text-sm text-clay-deep" role="alert">
                      Only {line.stock} left in this size. Lower the quantity before checkout.
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="h-fit rounded-[1.6rem] bg-paper-raised p-6 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl">Summary</h2>
          <div className="mt-5">
            <div className="h-1 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full bg-forest"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-muted">
              {remaining > 0
                ? `Add ${formatMoney(remaining)} for complimentary standard shipping.`
                : "Standard shipping is complimentary."}
            </p>
          </div>

          <form
            className="mt-6 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              handleApplyCode();
            }}
          >
            <label htmlFor="discount-code" className="sr-only">
              Discount code
            </label>
            <input
              id="discount-code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="Code"
              className={fieldClass}
            />
            <button type="submit" className="rounded-full border border-ink/15 px-4 text-sm">
              Apply
            </button>
          </form>
          {codeMessage && (
            <p className="mt-2 text-sm" role="status">
              {codeMessage}
            </p>
          )}
          {discountCode && (
            <p className="mt-3 flex items-center justify-between text-sm">
              <span>{discountCode}</span>
              <button type="button" onClick={handleRemoveCode} className="text-muted underline underline-offset-4">
                Remove
              </button>
            </p>
          )}

          <dl className="mt-6 grid gap-2 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{formatMoney(subtotal)}</dd>
            </div>
            {quoted.ok && quoted.quote.discount > 0 && (
              <div className="flex justify-between text-forest">
                <dt>Discount</dt>
                <dd className="tabular-nums">−{formatMoney(quoted.quote.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-muted">
              <dt>Shipping</dt>
              <dd>{quoted.ok ? (quoted.quote.shippingCost === 0 ? "Free" : formatMoney(quoted.quote.shippingCost)) : "At checkout"}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-line pt-3 text-base">
              <dt>Total</dt>
              <dd className="tabular-nums">{quoted.ok ? formatMoney(quoted.quote.total) : formatMoney(subtotal)}</dd>
            </div>
          </dl>
          {!quoted.ok && (
            <p className="mt-3 text-sm text-clay-deep" role="alert">
              {quoted.error}
            </p>
          )}
          {quoted.ok ? (
            <Link href="/checkout" className={`${solidButton} mt-6 w-full`}>
              Checkout
            </Link>
          ) : (
            <button type="button" className={`${solidButton} mt-6 w-full`} disabled>
              Checkout
            </button>
          )}
          <p className="mt-3 text-center text-xs text-muted">Codes: WELCOME15, GLOW20, ORRIS10, FREESHIP</p>
        </aside>
      </div>

      <Recommendations products={products} anchors={anchors} stockSource={stockSource} title="Add to the ritual" />
    </div>
  );
};
