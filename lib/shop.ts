import { priceRange } from "@/data/products";
import type { Concern, Product } from "@/lib/types";

export const priceBands = [
  { id: "under-40", label: "Under $40", test: (price: number) => price < 4000 },
  { id: "40-70", label: "$40 – $70", test: (price: number) => price >= 4000 && price <= 7000 },
  { id: "70-plus", label: "$70 and up", test: (price: number) => price > 7000 },
] as const;

export const sortOptions = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "rating", label: "Top rated" },
] as const;

export type ShopFilters = {
  q: string;
  categories: string[];
  concerns: string[];
  ingredients: string[];
  price: string;
  inStockOnly: boolean;
  sort: string;
};

const listParam = (value: string | null) =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const readShopFilters = (params: URLSearchParams): ShopFilters => ({
  q: params.get("q") ?? "",
  categories: listParam(params.get("category")),
  concerns: listParam(params.get("concern")),
  ingredients: listParam(params.get("ingredient")),
  price: params.get("price") ?? "",
  inStockOnly: params.get("stock") === "1",
  sort: params.get("sort") ?? "featured",
});

export const sortProducts = (list: Product[], sort: string) => {
  const next = [...list];
  const low = (product: Product) => priceRange(product).low;

  if (sort === "newest") next.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  else if (sort === "price-asc") next.sort((a, b) => low(a) - low(b));
  else if (sort === "price-desc") next.sort((a, b) => low(b) - low(a));
  else if (sort === "rating") next.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  else next.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);

  return next;
};

export const filterProducts = (
  list: Product[],
  filters: ShopFilters,
  isInStock: (product: Product) => boolean,
) => {
  const query = filters.q.trim().toLowerCase();
  const band = priceBands.find((item) => item.id === filters.price);

  const filtered = list.filter((product) => {
    if (filters.categories.length && !filters.categories.includes(product.category)) return false;
    if (
      filters.concerns.length &&
      !filters.concerns.some((concern) => product.concerns.includes(concern as Concern))
    ) {
      return false;
    }
    if (
      filters.ingredients.length &&
      !filters.ingredients.some((ingredient) =>
        product.ingredients.some((item) => item.toLowerCase().includes(ingredient.toLowerCase())),
      )
    ) {
      return false;
    }
    if (band && !band.test(priceRange(product).low)) return false;
    if (filters.inStockOnly && !isInStock(product)) return false;

    if (!query) return true;

    const haystack = [
      product.name,
      product.summary,
      product.category,
      product.scent,
      ...product.concerns,
      ...product.ingredients,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  return sortProducts(filtered, filters.sort);
};

export const activeFilterCount = (filters: ShopFilters) =>
  filters.categories.length +
  filters.concerns.length +
  filters.ingredients.length +
  (filters.price ? 1 : 0) +
  (filters.inStockOnly ? 1 : 0) +
  (filters.q.trim() ? 1 : 0);
