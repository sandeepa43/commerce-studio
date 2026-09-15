import { ProductCard } from "@/components/product-card";
import { recommendProducts } from "@/lib/recommendations";
import type { Product, StockSource } from "@/lib/types";

type RecommendationsProps = {
  products: Product[];
  anchors: Product[];
  stockSource: StockSource;
  title?: string;
};

export const Recommendations = ({
  products,
  anchors,
  stockSource,
  title = "Worn well with",
}: RecommendationsProps) => {
  const picks = recommendProducts(products, anchors, 4);
  if (!picks.length) return null;

  return (
    <section className="mt-16" aria-labelledby="recommendations-heading">
      <h2 id="recommendations-heading" className="font-serif text-4xl">
        {title}
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {picks.map((product) => (
          <ProductCard key={product.id} product={product} stockSource={stockSource} />
        ))}
      </div>
    </section>
  );
};
