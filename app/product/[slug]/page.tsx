import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPurchase } from "@/components/product-purchase";
import { Rating } from "@/components/rating";
import { Recommendations } from "@/components/recommendations";
import { priceRange } from "@/data/products";
import { getProductBySlug } from "@/lib/products";
import { brand, siteUrl } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
  const { products } = await import("@/lib/products").then((mod) => mod.getCatalog());
  return products.map((product) => ({ slug: product.slug }));
};

export const generateMetadata = async ({ params }: ProductPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);
  if (!product) return { title: "Product" };

  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${brand.name}`,
      description: product.summary,
      images: product.images.map((url) => ({ url })),
      type: "website",
    },
  };
};

const ProductPage = async ({ params }: ProductPageProps) => {
  const { slug } = await params;
  const { product, products, source } = await getProductBySlug(slug);
  if (!product) notFound();

  const { low, high } = priceRange(product);
  const inStock = product.variants.some((variant) => variant.stock > 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    image: product.images,
    sku: product.variants[0]?.sku,
    brand: { "@type": "Brand", name: brand.name },
    category: product.category,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    review: product.reviews.slice(0, 2).map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.author },
      reviewBody: review.quote,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
      },
    })),
    offers: {
      "@type": "AggregateOffer",
      lowPrice: (low / 100).toFixed(2),
      highPrice: (high / 100).toFixed(2),
      priceCurrency: "USD",
      offerCount: product.variants.length,
      availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${siteUrl}/product/${product.slug}`,
    },
  };

  return (
    <article className="px-5 py-8 lg:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/shop" className="hover:text-ink">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductPurchase product={product} stockSource={source} />

      <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-serif text-4xl">The formula</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{product.description}</p>
          <p className="mt-4 max-w-xl leading-relaxed">{product.story}</p>
        </div>
        <div>
          <h2 className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">In the bottle</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {product.ingredients.map((ingredient) => (
              <li key={ingredient}>
                <Link
                  href={`/shop?ingredient=${encodeURIComponent(ingredient.split(" ")[0] ?? ingredient)}`}
                  className="inline-block rounded-full border border-ink/15 px-3 py-1.5 text-sm hover:border-forest"
                >
                  {ingredient}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 divide-y divide-line border-y border-line">
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm">How to use</summary>
              <p className="pt-3 text-sm leading-relaxed text-muted">{product.howTo}</p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm">Scent</summary>
              <p className="pt-3 text-sm leading-relaxed text-muted">{product.scent}</p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm">Shipping and returns</summary>
              <p className="pt-3 text-sm leading-relaxed text-muted">
                Standard delivery is $6, or free over $75. Express is $14. Unopened bottles can come back within 30 days. The lip veil and the set are final sale once opened.
              </p>
            </details>
          </div>
        </div>
      </div>

      {product.reviews.length > 0 && (
        <section className="mt-16" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="font-serif text-4xl">
            Notes from the shelf
          </h2>
          <ul className="mt-8 grid gap-6 lg:grid-cols-2">
            {product.reviews.map((review) => (
              <li key={review.author} className="rounded-[1.4rem] bg-paper-raised p-6">
                <Rating value={review.rating} />
                <p className="mt-4 font-serif text-2xl leading-snug">“{review.quote}”</p>
                <p className="mt-4 text-sm text-muted">
                  {review.author}, {review.location}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Recommendations products={products} anchors={[product]} stockSource={source} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
};

export default ProductPage;
