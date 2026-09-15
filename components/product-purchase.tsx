"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart } from "lucide-react";
import { QuantityStepper } from "@/components/quantity-stepper";
import { Rating } from "@/components/rating";
import { ghostButton, solidButton } from "@/components/styles";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format";
import { availableStock, stockLabel } from "@/lib/inventory";
import type { Product, StockSource } from "@/lib/types";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";
import { useWishlistStore } from "@/store/wishlist-store";

type ProductPurchaseProps = {
  product: Product;
  stockSource: StockSource;
};

export const ProductPurchase = ({ product, stockSource }: ProductPurchaseProps) => {
  const orders = useOrderStore((state) => state.orders);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const saved = useWishlistStore((state) => state.ids.includes(product.id));
  const toggle = useWishlistStore((state) => state.toggle);

  const firstAvailable =
    product.variants.find((variant) => availableStock(variant, orders, stockSource) > 0) ?? product.variants[0];

  const [imageIndex, setImageIndex] = useState(0);
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<string | null>(null);

  const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0];
  const stock = availableStock(variant, orders, stockSource);
  const inCart = items.find((item) => item.variantId === variant.id)?.quantity ?? 0;
  const room = Math.max(stock - inCart, 0);
  const image = product.images[imageIndex] ?? product.images[0];

  const handleSelectVariant = (id: string) => {
    setVariantId(id);
    setQuantity(1);
    setMessage(null);
  };

  const handleAdd = () => {
    const result = addItem(
      { productId: product.id, variantId: variant.id, quantity },
      stock,
    );
    setMessage(result.ok ? `${product.name}, ${variant.label}, is in your bag.` : result.error);
  };

  const handleToggleWishlist = () => toggle(product.id);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] bg-sand">
          {image && (
            <Image
              src={image}
              alt={`${product.name}, photograph ${imageIndex + 1}`}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {product.images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setImageIndex(index)}
                aria-label={`Show photograph ${index + 1}`}
                aria-pressed={index === imageIndex}
                className={cn(
                  "relative h-20 w-16 overflow-hidden rounded-2xl bg-sand",
                  index === imageIndex && "ring-2 ring-forest ring-offset-2 ring-offset-paper",
                )}
              >
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:sticky lg:top-28">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">{product.eyebrow}</p>
        <h1 className="mt-3 font-serif text-5xl leading-[0.95] tracking-tight">{product.name}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <p className="text-lg tabular-nums">
            {variant.compareAt && (
              <span className="mr-2 text-muted line-through">{formatMoney(variant.compareAt)}</span>
            )}
            {formatMoney(variant.price)}
          </p>
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{product.summary}</p>

        <fieldset className="mt-8">
          <legend className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((option) => {
              const optionStock = availableStock(option, orders, stockSource);
              const selected = option.id === variant.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  disabled={optionStock <= 0}
                  onClick={() => handleSelectVariant(option.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40",
                    selected ? "border-forest bg-forest text-paper" : "border-ink/15",
                  )}
                >
                  {option.label}
                  <span className="ml-2 tabular-nums opacity-70">{formatMoney(option.price)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <p className={cn("mt-4 text-sm", stock > 0 && stock <= 5 ? "text-clay-deep" : "text-muted")}>
          {stockLabel(stock)}
          {variant.sku ? <span className="ml-2 text-xs uppercase tracking-[0.14em]">· {variant.sku}</span> : null}
        </p>

        <ul className="mt-6 grid gap-2 text-sm">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span aria-hidden className="text-forest">
                —
              </span>
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={quantity}
            max={Math.max(room, 1)}
            onChange={setQuantity}
            label={`Quantity for ${product.name}`}
          />
          <button type="button" onClick={handleAdd} disabled={room < 1} className={solidButton}>
            {room < 1 ? "Sold out" : "Add to bag"}
          </button>
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-pressed={saved}
            className={ghostButton}
          >
            <Heart className={cn("size-4", saved && "fill-clay text-clay")} aria-hidden />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
        {message && (
          <p className="mt-4 text-sm" role="status">
            {message}
          </p>
        )}
        {inCart > 0 && (
          <p className="mt-2 text-xs text-muted">
            {inCart} already in your bag
          </p>
        )}
      </div>
    </div>
  );
};
