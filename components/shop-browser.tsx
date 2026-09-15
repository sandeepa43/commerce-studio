"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { chipClass, eyebrowClass, fieldClass } from "@/components/styles";
import { productAvailability } from "@/lib/inventory";
import { activeFilterCount, filterProducts, priceBands, readShopFilters, sortOptions } from "@/lib/shop";
import { categories, concerns, ingredientFilters, type Product, type StockSource } from "@/lib/types";
import { useOrderStore } from "@/store/order-store";

type ShopBrowserProps = {
  products: Product[];
  stockSource: StockSource;
};

export const ShopBrowser = ({ products, stockSource }: ShopBrowserProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orders = useOrderStore((state) => state.orders);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filters = readShopFilters(new URLSearchParams(searchParams.toString()));
  const active = activeFilterCount(filters);

  const visible = filterProducts(products, filters, (product) => productAvailability(product, orders, stockSource) > 0);

  const updateParams = (mutate: (params: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams.toString());
    mutate(next);
    const query = next.toString();
    router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
  };

  const toggleList = (key: "category" | "concern" | "ingredient", value: string) => {
    updateParams((params) => {
      const current = (params.get(key) ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
      const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
      if (next.length) params.set(key, next.join(","));
      else params.delete(key);
    });
  };

  const handleQueryChange = (value: string) => {
    updateParams((params) => {
      if (value) params.set("q", value);
      else params.delete("q");
    });
  };

  const handleSort = (value: string) => {
    updateParams((params) => {
      if (!value || value === "featured") params.delete("sort");
      else params.set("sort", value);
    });
  };

  const handlePrice = (id: string) => {
    updateParams((params) => {
      if (params.get("price") === id) params.delete("price");
      else params.set("price", id);
    });
  };

  const handleStock = () => {
    updateParams((params) => {
      if (params.get("stock") === "1") params.delete("stock");
      else params.set("stock", "1");
    });
  };

  const handleClear = () => {
    router.replace("/shop", { scroll: false });
  };

  const handleToggleFilters = () => setFiltersOpen((open) => !open);

  return (
    <div className="px-5 py-10 lg:px-8 lg:py-14">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={eyebrowClass}>The house</p>
          <h1 className="mt-2 font-serif text-5xl tracking-tight sm:text-6xl">Shop</h1>
        </div>
        <p className="text-sm text-muted">
          {visible.length} of {products.length}
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <form role="search" className="relative min-w-0 flex-1" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="shop-search"
            value={filters.q}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Search iris, ceramide, mist…"
            className={`${fieldClass} pl-11`}
          />
        </form>
        <label className="sr-only" htmlFor="shop-sort">
          Sort
        </label>
        <select
          id="shop-sort"
          value={filters.sort}
          onChange={(event) => handleSort(event.target.value)}
          className={`${fieldClass} sm:w-56`}
        >
          {sortOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm lg:hidden"
          aria-expanded={filtersOpen}
          onClick={handleToggleFilters}
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          Filters{active > 0 ? ` (${active})` : ""}
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[15.5rem_1fr]">
        <aside className={filtersOpen ? "block" : "hidden lg:block"}>
          <div className="lg:sticky lg:top-28">
            <div className="mb-2 flex items-center justify-between">
              <p className={eyebrowClass}>Filter</p>
              {active > 0 && (
                <button type="button" onClick={handleClear} className="text-sm underline underline-offset-4">
                  Clear
                </button>
              )}
            </div>
            <fieldset className="border-t border-line py-5">
              <legend className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Category</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={filters.categories.includes(category)}
                    className={chipClass(filters.categories.includes(category))}
                    onClick={() => toggleList("category", category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="border-t border-line py-5">
              <legend className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Concern</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {concerns.map((concern) => (
                  <button
                    key={concern}
                    type="button"
                    aria-pressed={filters.concerns.includes(concern)}
                    className={chipClass(filters.concerns.includes(concern))}
                    onClick={() => toggleList("concern", concern)}
                  >
                    {concern}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="border-t border-line py-5">
              <legend className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Ingredient</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {ingredientFilters.map((ingredient) => (
                  <button
                    key={ingredient}
                    type="button"
                    aria-pressed={filters.ingredients.includes(ingredient)}
                    className={chipClass(filters.ingredients.includes(ingredient))}
                    onClick={() => toggleList("ingredient", ingredient)}
                  >
                    {ingredient}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="border-t border-line py-5">
              <legend className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Price</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {priceBands.map((band) => (
                  <button
                    key={band.id}
                    type="button"
                    aria-pressed={filters.price === band.id}
                    className={chipClass(filters.price === band.id)}
                    onClick={() => handlePrice(band.id)}
                  >
                    {band.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="border-t border-line py-5">
              <legend className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Stock</legend>
              <div className="mt-3">
                <button
                  type="button"
                  aria-pressed={filters.inStockOnly}
                  className={chipClass(filters.inStockOnly)}
                  onClick={handleStock}
                >
                  In stock
                </button>
              </div>
            </fieldset>
          </div>
        </aside>

        {visible.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 xl:grid-cols-3">
            {visible.map((product, index) => (
              <ProductCard key={product.id} product={product} stockSource={stockSource} priority={index < 2} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.6rem] border border-dashed border-ink/20 px-6 py-16 text-center">
            <p className="font-serif text-3xl">Nothing in that edit.</p>
            <p className="mt-3 text-sm text-muted">Try a wider concern, or clear the filters.</p>
            <button type="button" onClick={handleClear} className="mt-6 text-sm underline underline-offset-4">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
