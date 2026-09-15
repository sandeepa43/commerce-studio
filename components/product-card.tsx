"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import { priceRange } from "@/data/products";
import { formatMoney } from "@/lib/format";
import { availableStock, productAvailability } from "@/lib/inventory";
import { cn } from "@/lib/cn";
import type { Product, StockSource } from "@/lib/types";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";
import { useWishlistStore } from "@/store/wishlist-store";

type ProductCardProps = {
  product: Product;
  stockSource: StockSource;
  priority?: boolean;
};

export const ProductCard = ({ product, stockSource, priority = false }: ProductCardProps) => {
  const orders = useOrderStore((state) => state.orders);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const savedIds = useWishlistStore((state) => state.ids);
  const toggle = useWishlistStore((state) => state.toggle);
  const [notice, setNotice] = useState<string | null>(null);

  const saved = savedIds.includes(product.id);
  const { low, high } = priceRange(product);
  const totalStock = productAvailability(product, orders, stockSource);
  const variant =
    product.variants.find((item) => availableStock(item, orders, stockSource) - (items.find((line) => line.variantId === item.id)?.quantity ?? 0) > 0) ??
    null;

  const handleToggleWishlist = () => toggle(product.id);

  const handleQuickAdd = () => {
    if (!variant) return;
    const stock = availableStock(variant, orders, stockSource);
    const result = addItem(
      { productId: product.id, variantId: variant.id, quantity: 1 },
      stock,
    );
    setNotice(result.ok ? `Added · ${variant.label}` : result.error);
  };

  return (
    <article className="group">
      <div className="relative">
        <Link href={`/product/${product.slug}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-sand">
            {product.images[0] && (
              <Image
                src={product.images[0]}
                alt={`${product.name}, ${product.category.toLowerCase()}`}
                fill
                priority={priority}
                sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            )}
          </div>
        </Link>
        {product.badge && (
          <p className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.16em]">
            {product.badge}
          </p>
        )}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-paper/90"
        >
          <Heart className={cn("size-4", saved && "fill-clay text-clay")} aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link href={`/product/${product.slug}`} className="font-serif text-xl leading-tight hover:text-forest">
            {product.name}
          </Link>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{product.category}</p>
        </div>
        <p className="shrink-0 text-sm tabular-nums">
          {low === high ? formatMoney(low) : `From ${formatMoney(low)}`}
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-muted" aria-live="polite">
          {notice ?? (totalStock === 0 ? "Sold out" : product.concerns.slice(0, 2).join(" · "))}
        </p>
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={!variant}
          className="text-sm underline decoration-ink/30 underline-offset-4 disabled:no-underline disabled:opacity-40"
        >
          {variant ? "Add" : "Sold out"}
        </button>
      </div>
    </article>
  );
};
