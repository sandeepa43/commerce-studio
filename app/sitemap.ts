import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/products";
import { siteUrl } from "@/lib/site";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const { products } = await getCatalog();
  const now = new Date();
  const pages = ["", "/shop", "/about"].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: now,
  }));

  return [
    ...pages,
    ...products.map((product) => ({
      url: `${siteUrl}/product/${product.slug}`,
      lastModified: new Date(product.createdAt),
    })),
  ];
};

export default sitemap;
