import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/shop-browser";
import { getCatalog } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Twelve Orris formulas. Filter by concern, ingredient, price, and what is actually in stock.",
  alternates: { canonical: "/shop" },
};

const ShopPage = async () => {
  const { products, source } = await getCatalog();

  return (
    <Suspense fallback={<p className="px-5 py-20 text-sm text-muted lg:px-8">Loading the house…</p>}>
      <ShopBrowser products={products} stockSource={source} />
    </Suspense>
  );
};

export default ShopPage;
