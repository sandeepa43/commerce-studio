import type { Product } from "@/lib/types";

const scoreAgainst = (candidate: Product, anchors: Product[]) =>
  anchors.reduce((total, anchor) => {
    const sharedConcerns = candidate.concerns.filter((concern) =>
      anchor.concerns.includes(concern),
    ).length;
    const sharedIngredients = candidate.ingredients.filter((ingredient) =>
      anchor.ingredients.some((item) => item.includes(ingredient) || ingredient.includes(item)),
    ).length;

    return (
      total +
      (candidate.category === anchor.category ? 3 : 0) +
      sharedConcerns * 2 +
      sharedIngredients
    );
  }, 0);

export const recommendProducts = (
  products: Product[],
  anchors: Product[],
  limit = 4,
) => {
  const anchorIds = new Set(anchors.map((product) => product.id));
  const pool = products.filter((product) => !anchorIds.has(product.id));

  if (!anchors.length) {
    return [...pool].sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating).slice(0, limit);
  }

  return [...pool]
    .map((product) => ({ product, score: scoreAgainst(product, anchors) }))
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)
    .slice(0, limit)
    .map((entry) => entry.product);
};
