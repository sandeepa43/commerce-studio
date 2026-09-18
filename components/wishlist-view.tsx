"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { eyebrowClass, solidButton } from "@/components/styles";
import { useHydrated } from "@/lib/use-hydrated";
import type { Product, StockSource } from "@/lib/types";
import { useWishlistStore } from "@/store/wishlist-store";

type WishlistViewProps = {
  products: Product[];
  stockSource: StockSource;
};

export const WishlistView = ({ products, stockSource }: WishlistViewProps) => {
  const hydrated = useHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const saved = products.filter((product) => ids.includes(product.id));

  if (!hydrated) {
    return <p className="px-5 py-20 text-sm text-muted lg:px-8">Opening your wishlist…</p>;
  }

  return (
    <div className="px-5 py-10 lg:px-8 lg:py-14">
      <p className={eyebrowClass}>Saved</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">Wishlist</h1>
      {saved.length ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} stockSource={stockSource} />
          ))}
        </div>
      ) : (
        <div className="mt-10 max-w-md">
          <p className="text-muted">Nothing saved yet. Heart a formula and it stays on this device.</p>
          <Link href="/shop" className={`${solidButton} mt-8`}>
            Browse the house
          </Link>
        </div>
      )}
    </div>
  );
};
