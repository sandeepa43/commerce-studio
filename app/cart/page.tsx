import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { getCatalog } from "@/lib/products";

export const metadata: Metadata = {
  title: "Bag",
  robots: { index: false, follow: false },
};

const CartPage = async () => {
  const { products, source } = await getCatalog();
  return <CartView products={products} stockSource={source} />;
};

export default CartPage;
