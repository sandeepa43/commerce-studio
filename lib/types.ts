export const categories = ["Cleanse", "Treat", "Moisturize", "Protect", "Sets"] as const;
export const concerns = ["Dryness", "Dullness", "Sensitivity", "Balance", "Fine lines"] as const;
export const ingredientFilters = [
  "Niacinamide",
  "Ceramides",
  "Vitamin C",
  "Centella",
  "Squalane",
  "Bakuchiol",
  "Kaolin",
  "Iris",
] as const;

export type Category = (typeof categories)[number];
export type Concern = (typeof concerns)[number];
export type StockSource = "seed" | "supabase";

export type Variant = {
  id: string;
  label: string;
  price: number;
  compareAt: number | null;
  sku: string;
  stock: number;
};

export type Review = {
  author: string;
  location: string;
  quote: string;
  rating: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  story: string;
  howTo: string;
  scent: string;
  category: Category;
  concerns: Concern[];
  ingredients: string[];
  highlights: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  images: string[];
  featured: boolean;
  badge: string | null;
  createdAt: string;
  variants: Variant[];
};

export type ShippingMethodId = "standard" | "express";

export type CartLineInput = {
  productId: string;
  variantId: string;
  quantity: number;
};

export type CustomerDetails = {
  email: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postal: string;
  country: string;
};

export type QuoteLine = {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  image: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Quote = {
  lines: QuoteLine[];
  subtotal: number;
  discount: number;
  discountCode: string | null;
  discountLabel: string | null;
  shippingMethodId: ShippingMethodId;
  shippingLabel: string;
  shippingDetail: string;
  shippingCost: number;
  total: number;
};

export type OrderStatus = "paid" | "packed" | "shipped" | "delivered";

export type OrderRecord = {
  id: string;
  email: string;
  createdAt: string;
  status: OrderStatus;
  trackingNumber: string;
  items: QuoteLine[];
  customer: CustomerDetails;
  shippingMethodId: ShippingMethodId;
  shippingLabel: string;
  shippingDetail: string;
  subtotal: number;
  discount: number;
  discountCode: string | null;
  shippingCost: number;
  total: number;
  payment: {
    provider: "stripe" | "demo";
    paymentIntentId: string | null;
  };
};
