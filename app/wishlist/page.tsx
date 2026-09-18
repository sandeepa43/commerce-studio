import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist-view";
import { getCatalog } from "@/lib/products";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false, follow: false },
};

const WishlistPage = async () => {
  const { products, source } = await getCatalog();
  return <WishlistView products={products} stockSource={source} />;
};

export default WishlistPage;
