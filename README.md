# commerce-studio

Orris is a fictional twelve-product skincare house. This repository is the storefront: a catalogue with filters, sized variants and stock, a bag and wishlist that stay on the device, a three-step checkout, Stripe test payments, discount codes, order tracking, recommendations, and product pages written for search.

The shop runs without accounts. Add Stripe and Supabase when you want real test charges and a shared order table. Until then, catalogue data lives in `data/products.ts` and orders stay in the browser.

## Stack

- Next.js, React, TypeScript
- Tailwind CSS
- Zustand, persisted to local storage
- Stripe PaymentIntents (test mode)
- Supabase Postgres for catalogue override, orders, and stock

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

Open [http://localhost:3000](http://localhost:3000).

## What you can do

- Filter the shop by category, concern, ingredient, price, and stock. Sort by featured, newest, price, or rating. Search is in the URL, so a filter can be shared.
- Choose a size. Stock is per variant. The 100 ml clay is sold out, a few sizes are down to the last bottles, and a purchase on this device reduces what you can add next.
- Save products to a wishlist and keep the bag, including a discount code, after a refresh.
- Check out in three steps: details, delivery, payment. Standard shipping is $6, or free over $75. Express is $14.
- Pay with a Stripe test card when keys are set. Without keys, checkout still completes in demo mode and writes the order locally.
- Read purchase history and a tracking timeline at `/orders`.
- Product pages ship with metadata, canonical URLs, Open Graph images, and Product JSON-LD. Recommendations use shared concerns, ingredients, and category.

## Discount codes

| Code | Offer |
| --- | --- |
| `WELCOME15` | 15% off |
| `GLOW20` | 20% off orders over $80 |
| `ORRIS10` | 10% off |
| `FREESHIP` | Complimentary shipping |

The payment route re-quotes the bag on the server. The browser does not get to name its own total.

## Stripe test mode

Copy `.env.example` to `.env.local` and add test keys from the Stripe dashboard.

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Use card `4242 4242 4242 4242`, any future expiry, any CVC, and any postal code.

To receive `payment_intent.succeeded` locally:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Supabase

1. Create a project and run `supabase/schema.sql` in the SQL editor.
2. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
3. Insert products and variants using the column names in the schema. Reviews are a JSON array of `{ author, location, quote, rating }`.

If the tables are empty or the keys are missing, the typed catalogue in `data/products.ts` is used. Orders are still saved in the browser. When the service role key is present, `/api/orders` writes the order and decrements variant stock. Row level security lets the anon key read the catalogue only.

## Project map

```text
app/                  routes, checkout APIs, sitemap
components/           shop, product, bag, checkout
data/products.ts      the twelve formulas, sizes, and stock
lib/                  pricing, discounts, inventory, Supabase
store/                persisted bag, wishlist, and orders
supabase/schema.sql   tables and policies
```
