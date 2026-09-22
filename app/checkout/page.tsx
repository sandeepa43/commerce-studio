import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout-flow";
import { getCatalog } from "@/lib/products";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

const CheckoutPage = async () => {
  const { products, source } = await getCatalog();
  return <CheckoutFlow products={products} stockSource={source} />;
};

export default CheckoutPage;
