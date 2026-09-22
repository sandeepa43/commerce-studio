import type { CustomerDetails, OrderRecord, Quote } from "@/lib/types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Portugal",
  "France",
  "Germany",
  "India",
  "Australia",
  "Japan",
  "United Arab Emirates",
] as const;

export const emptyCustomer = (): CustomerDetails => ({
  email: "",
  firstName: "",
  lastName: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postal: "",
  country: "United States",
});

export const validateCustomer = (customer: CustomerDetails) => {
  if (!emailPattern.test(customer.email.trim())) return "Enter a valid email.";
  if (customer.firstName.trim().length < 2) return "Enter your first name.";
  if (customer.lastName.trim().length < 2) return "Enter your last name.";
  if (customer.line1.trim().length < 4) return "Enter a street address.";
  if (customer.city.trim().length < 2) return "Enter a city.";
  if (customer.region.trim().length < 2) return "Enter a state or region.";
  if (customer.postal.trim().length < 3) return "Enter a postal code.";
  if (!customer.country.trim()) return "Choose a country.";
  return null;
};

export const buildOrder = (
  input: {
    id: string;
    trackingNumber: string;
    customer: CustomerDetails;
    quote: Quote;
    payment: OrderRecord["payment"];
  },
): OrderRecord => ({
  id: input.id,
  email: input.customer.email.trim(),
  createdAt: new Date().toISOString(),
  status: "packed",
  trackingNumber: input.trackingNumber,
  items: input.quote.lines,
  customer: {
    ...input.customer,
    email: input.customer.email.trim(),
  },
  shippingMethodId: input.quote.shippingMethodId,
  shippingLabel: input.quote.shippingLabel,
  shippingDetail: input.quote.shippingDetail,
  subtotal: input.quote.subtotal,
  discount: input.quote.discount,
  discountCode: input.quote.discountCode,
  shippingCost: input.quote.shippingCost,
  total: input.quote.total,
  payment: input.payment,
});
