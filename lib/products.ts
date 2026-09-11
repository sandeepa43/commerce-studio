import { connection } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { products as seedProducts } from "@/data/products";
import { categories, concerns, type Category, type Concern, type Product, type Review, type StockSource, type Variant } from "@/lib/types";

const isCategory = (value: string): value is Category =>
  (categories as readonly string[]).includes(value);

const isConcern = (value: string): value is Concern =>
  (concerns as readonly string[]).includes(value);

const asString = (value: unknown, fallback = "") => (typeof value === "string" ? value : fallback);

const asNumber = (value: unknown, fallback = 0) =>
  typeof value === "number" && Number.isFinite(value) ? value : fallback;

const asStringList = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

const mapVariant = (value: unknown): Variant | null => {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  const id = asString(row.id);
  const label = asString(row.label);
  const sku = asString(row.sku);
  if (!id || !label || !sku) return null;

  return {
    id,
    label,
    sku,
    price: asNumber(row.price),
    compareAt: row.compare_at === null || row.compare_at === undefined ? null : asNumber(row.compare_at),
    stock: asNumber(row.stock),
  };
};

const mapReview = (value: unknown): Review | null => {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  const author = asString(row.author);
  const quote = asString(row.quote);
  if (!author || !quote) return null;
  return {
    author,
    quote,
    location: asString(row.location),
    rating: asNumber(row.rating, 5),
  };
};

const mapProduct = (value: unknown): Product | null => {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  const category = asString(row.category);
  if (!isCategory(category)) return null;

  const variants = Array.isArray(row.variants)
    ? row.variants.flatMap((variant) => {
        const mapped = mapVariant(variant);
        return mapped ? [mapped] : [];
      })
    : [];

  if (!variants.length) return null;

  const id = asString(row.id);
  const slug = asString(row.slug);
  const name = asString(row.name);
  if (!id || !slug || !name) return null;

  return {
    id,
    slug,
    name,
    eyebrow: asString(row.eyebrow),
    summary: asString(row.summary),
    description: asString(row.description),
    story: asString(row.story),
    howTo: asString(row.how_to),
    scent: asString(row.scent),
    category,
    concerns: asStringList(row.concerns).filter(isConcern),
    ingredients: asStringList(row.ingredients),
    highlights: asStringList(row.highlights),
    rating: asNumber(row.rating),
    reviewCount: asNumber(row.review_count),
    reviews: Array.isArray(row.reviews)
      ? row.reviews.flatMap((review) => {
          const mapped = mapReview(review);
          return mapped ? [mapped] : [];
        })
      : [],
    images: asStringList(row.images),
    featured: row.featured === true,
    badge: typeof row.badge === "string" ? row.badge : null,
    createdAt: asString(row.created_at).slice(0, 10),
    variants,
  };
};

export const getCatalog = async (): Promise<{ products: Product[]; source: StockSource }> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return { products: seedProducts, source: "seed" };

  try {
    await connection();
    const supabase = createClient(url, key);
    const { data, error } = await supabase.from("products").select("*, variants(*)");
    if (error || !data?.length) return { products: seedProducts, source: "seed" };

    const mapped = data.flatMap((row) => {
      const product = mapProduct(row);
      return product ? [product] : [];
    });

    if (!mapped.length) return { products: seedProducts, source: "seed" };
    return { products: mapped, source: "supabase" };
  } catch {
    return { products: seedProducts, source: "seed" };
  }
};

export const getProductBySlug = async (slug: string) => {
  const catalog = await getCatalog();
  const product = catalog.products.find((item) => item.slug === slug) ?? null;
  return { product, source: catalog.source, products: catalog.products };
};
