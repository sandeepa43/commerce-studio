import type { Product } from "@/lib/types";

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const products: Product[] = [
  {
    id: "prd_morning_veil",
    slug: "morning-veil-cleanser",
    name: "Morning Veil Cleanser",
    eyebrow: "Cleanse · Gel",
    summary: "A low-foam gel that lifts SPF and the night oil without stripping the barrier.",
    description:
      "Amino acid surfactants and a little glycerin. It rinses clean, leaves no squeak, and is the first step of every Orris ritual. Use it once in the morning and again before the night oil.",
    story:
      "The first formula Inês kept. She wanted a cleanser that could remove mineral SPF and still feel like water five minutes later. Iris water is in the base, not as a perfume.",
    howTo: "Massage a walnut-sized amount over damp skin for thirty seconds. Rinse with lukewarm water. Follow with essence while the skin is still wet.",
    scent: "A clean, watery iris. No added fragrance oil.",
    category: "Cleanse",
    concerns: ["Balance", "Sensitivity"],
    ingredients: ["Iris water", "Glycerin", "Amino acid surfactants", "Panthenol", "Allantoin"],
    highlights: ["Removes SPF", "No squeaky finish", "Fragrance-free"],
    rating: 4.8,
    reviewCount: 186,
    reviews: [
      {
        author: "Jonah P.",
        location: "Brooklyn",
        quote: "I bought it for the iris. It is the first cleanser that does not make my skin feel punished.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1556228578-0d85b1a4d571"),
      photo("photo-1556228720-195a672e8a03"),
    ],
    featured: true,
    badge: "House staple",
    createdAt: "2024-03-12",
    variants: [
      { id: "var_veil_150", label: "150 ml", price: 2800, compareAt: null, sku: "ORR-VEIL-150", stock: 4 },
      { id: "var_veil_250", label: "250 ml", price: 4200, compareAt: null, sku: "ORR-VEIL-250", stock: 22 },
    ],
  },
  {
    id: "prd_quiet_water",
    slug: "quiet-water-essence",
    name: "Quiet Water Essence",
    eyebrow: "Treat · Essence",
    summary: "A watery beta-glucan essence that makes every layer after it sink in faster.",
    description:
      "Pressed in thin layers under serum. Beta-glucan, tremella, and a pinch of niacinamide. It is not a toner you wipe off. It stays on the skin and does the quiet work.",
    story:
      "Quiet Water started as the rinse from our iris distillation. We kept the mineral-heavy fraction, then built a humectant stack around it so the serum would not sit on top of dry skin.",
    howTo: "Pat two or three layers onto damp skin. Wait a minute. Then apply serum.",
    scent: "Almost nothing. A faint green stem if you look for it.",
    category: "Treat",
    concerns: ["Dryness", "Dullness"],
    ingredients: ["Iris water", "Beta-glucan", "Tremella", "Niacinamide", "Glycerin"],
    highlights: ["Layer under serum", "5% niacinamide", "No alcohol"],
    rating: 4.7,
    reviewCount: 142,
    reviews: [
      {
        author: "Leila N.",
        location: "Lyon",
        quote: "Two layers and the serum stops pilling. My skin looks like it slept.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1570194065650-d99fb4b38b15"),
      photo("photo-1617897903246-719242758050"),
    ],
    featured: false,
    badge: null,
    createdAt: "2024-06-02",
    variants: [
      { id: "var_quiet_100", label: "100 ml", price: 4600, compareAt: null, sku: "ORR-QUIET-100", stock: 16 },
      { id: "var_quiet_180", label: "180 ml", price: 6800, compareAt: null, sku: "ORR-QUIET-180", stock: 9 },
    ],
  },
  {
    id: "prd_orris_root",
    slug: "orris-root-serum",
    name: "Orris Root Serum",
    eyebrow: "Treat · Serum",
    summary: "The house serum. Iris extract, niacinamide, and a ceramide that keeps the glow from turning tight.",
    description:
      "A milky serum for dull, city-tired skin. Two percent iris root extract, five percent niacinamide, and ceramide NP. It brightens without the sting of a strong acid and wears well under mineral SPF.",
    story:
      "Orris root is usually a perfume material. We spent a year finding an extract that would soften the look of uneven tone and still belong in a bland, calm routine. This is the bottle the studio is named for.",
    howTo: "Three drops, pressed over essence, morning and night. Give it a minute before cream. Use SPF in the daytime.",
    scent: "Powdery iris, like the inside of a wooden drawer. Very light.",
    category: "Treat",
    concerns: ["Dullness", "Fine lines", "Dryness"],
    ingredients: ["Iris root extract", "Niacinamide", "Ceramides", "Squalane", "Panthenol"],
    highlights: ["2% iris root", "5% niacinamide", "Ceramide NP"],
    rating: 4.9,
    reviewCount: 318,
    reviews: [
      {
        author: "Amelia V.",
        location: "Porto",
        quote: "The serum replaced three bottles on my shelf. My skin looks rested, not coated.",
        rating: 5,
      },
      {
        author: "Mina S.",
        location: "Chicago",
        quote: "I expected perfume. I got a calm, even tone by week three.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1620916566398-39f1143ab7be"),
      photo("photo-1601049676869-702ea24cfd58"),
    ],
    featured: true,
    badge: "House favourite",
    createdAt: "2023-11-08",
    variants: [
      { id: "var_root_30", label: "30 ml", price: 6400, compareAt: null, sku: "ORR-ROOT-30", stock: 14 },
      { id: "var_root_50", label: "50 ml", price: 9200, compareAt: null, sku: "ORR-ROOT-50", stock: 7 },
      { id: "var_root_100", label: "100 ml", price: 12800, compareAt: null, sku: "ORR-ROOT-100", stock: 3 },
    ],
  },
  {
    id: "prd_cloud_barrier",
    slug: "cloud-barrier-cream",
    name: "Cloud Barrier Cream",
    eyebrow: "Moisturize · Cream",
    summary: "A cushiony ceramide cream for skin that drinks everything and still feels tight by noon.",
    description:
      "Cholesterol, ceramides, and fatty acids in the ratio a barrier actually uses. The finish is soft, not glossy. It is the last step at night and the buffer under SPF in the morning.",
    story:
      "Most of the people who write to us have already tried a dozen rich creams. Cloud is deliberately plain: lipids, a little squalane, and enough water that it does not sit in the lines around the mouth.",
    howTo: "Warm a pea-sized amount between your fingers and press it in. A second pea on the cheeks if the air is dry.",
    scent: "Unscented. You might catch a faint oat note from the lipid base.",
    category: "Moisturize",
    concerns: ["Dryness", "Sensitivity"],
    ingredients: ["Ceramides", "Cholesterol", "Squalane", "Glycerin", "Oat extract"],
    highlights: ["Barrier lipids", "Works under SPF", "Unscented"],
    rating: 4.8,
    reviewCount: 241,
    reviews: [
      {
        author: "Jonah P.",
        location: "Brooklyn",
        quote: "I stayed for this cream. The tight feeling by lunch is gone.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1611930022073-b7a4ba5fcccd"),
      photo("photo-1556228453-efd6c1ff04f6"),
    ],
    featured: true,
    badge: null,
    createdAt: "2024-01-19",
    variants: [
      { id: "var_cloud_50", label: "50 ml", price: 3800, compareAt: null, sku: "ORR-CLOUD-50", stock: 19 },
      { id: "var_cloud_80", label: "80 ml", price: 5400, compareAt: null, sku: "ORR-CLOUD-80", stock: 11 },
    ],
  },
  {
    id: "prd_mineral_day",
    slug: "mineral-day-veil",
    name: "Mineral Day Veil",
    eyebrow: "Protect · SPF 30",
    summary: "A mineral SPF 30 with a sheer, slightly satin finish. No white cast on medium and deep skin.",
    description:
      "Non-nano zinc, iron oxides, and a squalane slip so it does not drag over the serum. SPF 30, broad spectrum. It is tinted in one universal shade, not a foundation.",
    story:
      "We refused to ship a routine that ended in a chalky SPF. Day Veil took the longest of the twelve. The tint is there to cancel the zinc, not to match a season.",
    howTo: "Apply two fingers’ length as the last morning step. Reapply if you are outside for long. It does not pill over Cloud Barrier.",
    scent: "Unscented.",
    category: "Protect",
    concerns: ["Dullness", "Sensitivity"],
    ingredients: ["Zinc oxide", "Iron oxides", "Squalane", "Ceramides", "Vitamin E"],
    highlights: ["SPF 30 mineral", "Sheer tint", "No white cast"],
    rating: 4.6,
    reviewCount: 167,
    reviews: [
      {
        author: "Priya R.",
        location: "London",
        quote: "I can wear this over the serum and still look like myself on a video call.",
        rating: 4,
      },
    ],
    images: [
      photo("photo-1556228720-195a672e8a03"),
      photo("photo-1570172619644-dfd03ed5d881"),
    ],
    featured: false,
    badge: null,
    createdAt: "2024-04-28",
    variants: [
      { id: "var_day_40", label: "40 ml", price: 3600, compareAt: null, sku: "ORR-DAY-40", stock: 27 },
    ],
  },
  {
    id: "prd_neroli_oil",
    slug: "neroli-night-oil",
    name: "Neroli Night Oil",
    eyebrow: "Moisturize · Oil",
    summary: "Five cold-pressed oils and a drop of neroli. The overnight seal for skin that wakes up creased.",
    description:
      "Squalane, rosehip, meadowfoam, jojoba, and a measured neroli distillate. It is a seal, not a treatment. Two drops over cream, not a palmful.",
    story:
      "Night Oil is the only scented thing we make on purpose. Neroli is there because it is the smell of the studio after dark, and because a ritual people enjoy is a ritual they finish.",
    howTo: "After cream, press two drops over the face and one over the neck. Skip it on nights you use the clay polish.",
    scent: "Bitter orange blossom. Soft, not a candle.",
    category: "Moisturize",
    concerns: ["Dryness", "Fine lines"],
    ingredients: ["Squalane", "Rosehip", "Meadowfoam", "Jojoba", "Neroli"],
    highlights: ["Two-drop seal", "Cold-pressed", "Neroli, not perfume"],
    rating: 4.9,
    reviewCount: 203,
    reviews: [
      {
        author: "Helena M.",
        location: "Lisbon",
        quote: "I wake up without the crease between my brows looking quite so decided.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1608571423902-eed4a5ad8108"),
      photo("photo-1608248543803-ba4f8c70ae0b"),
    ],
    featured: true,
    badge: null,
    createdAt: "2024-02-14",
    variants: [
      { id: "var_neroli_30", label: "30 ml", price: 5800, compareAt: null, sku: "ORR-NEROLI-30", stock: 12 },
      { id: "var_neroli_50", label: "50 ml", price: 8400, compareAt: null, sku: "ORR-NEROLI-50", stock: 6 },
    ],
  },
  {
    id: "prd_centella_mist",
    slug: "centella-calm-mist",
    name: "Centella Calm Mist",
    eyebrow: "Treat · Mist",
    summary: "A centella and panthenol mist for skin that flushes on the commute or after clay.",
    description:
      "Not a setting spray. A thin centella water you mist on after cleansing, or over makeup when the heating is unkind. Panthenol and a little glycerin keep it from evaporating into tightness.",
    story:
      "We bottled this for the weeks we test the clay polish. People kept stealing the lab bottle, so it became number seven.",
    howTo: "Shake once. Mist from an arm’s length and press it in. It can go over Day Veil.",
    scent: "Green and clean. Centella, not essential oil.",
    category: "Treat",
    concerns: ["Sensitivity", "Balance"],
    ingredients: ["Centella", "Panthenol", "Glycerin", "Iris water", "Allantoin"],
    highlights: ["Centella water", "After sun or clay", "Press, don’t let it air-dry"],
    rating: 4.7,
    reviewCount: 98,
    reviews: [
      {
        author: "Sofia K.",
        location: "Berlin",
        quote: "The only mist I have finished. I keep it in the studio bag.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1598440947619-2c35fc9aa908"),
      photo("photo-1611930022073-b7a4ba5fcccd"),
    ],
    featured: false,
    badge: "New",
    createdAt: "2026-08-18",
    variants: [
      { id: "var_mist_100", label: "100 ml", price: 3200, compareAt: null, sku: "ORR-MIST-100", stock: 31 },
    ],
  },
  {
    id: "prd_pink_clay",
    slug: "pink-clay-polish",
    name: "Pink Clay Polish",
    eyebrow: "Cleanse · Mask",
    summary: "Kaolin, lactic acid at a polite strength, and oat. A weekly polish, not a punishment.",
    description:
      "Use it once a week when texture builds up. The lactic acid is at 5%, buffered, and the clay is there to lift, not to vacuum the moisture out of your face. Rinse before it goes chalky.",
    story:
      "Pink clay from the Alentejo, milled fine. We tell everyone to rinse it early. A mask that cracks is a mask that took too much.",
    howTo: "On dry skin, once a week. Leave for six minutes. Rinse with a wet cloth, then essence, serum, cream. Skip the night oil.",
    scent: "Wet clay and a little oat. Unscented otherwise.",
    category: "Cleanse",
    concerns: ["Dullness", "Balance"],
    ingredients: ["Kaolin", "Lactic acid", "Oat extract", "Glycerin", "Centella"],
    highlights: ["Weekly, not daily", "5% lactic", "Rinse before it dries"],
    rating: 4.5,
    reviewCount: 121,
    reviews: [
      {
        author: "Chris A.",
        location: "Montreal",
        quote: "I rinse at six minutes as told. Skin is smooth the next morning, not angry.",
        rating: 4,
      },
    ],
    images: [
      photo("photo-1571781926291-c477ebfd024b"),
      photo("photo-1556228578-0d85b1a4d571"),
    ],
    featured: false,
    badge: null,
    createdAt: "2025-05-09",
    variants: [
      { id: "var_clay_50", label: "50 ml", price: 3400, compareAt: null, sku: "ORR-CLAY-50", stock: 8 },
      { id: "var_clay_100", label: "100 ml", price: 5200, compareAt: null, sku: "ORR-CLAY-100", stock: 0 },
    ],
  },
  {
    id: "prd_honey_lip",
    slug: "honey-lip-veil",
    name: "Honey Lip Veil",
    eyebrow: "Moisturize · Lip",
    summary: "A thin honey and beeswax veil. Not a balm you reapply every ten minutes.",
    description:
      "Beeswax, honey extract, and squalane in a short tin. It sits close to the lip and does not sweet-talk the whole room. One of the few products we make with a bee ingredient, and we say so.",
    story:
      "Desk drawers in the studio kept filling up with half-used balms. This is the one people actually finish.",
    howTo: "A fingertip is enough. It layers under lipstick if you wait a minute.",
    scent: "Warm honey, very quiet.",
    category: "Moisturize",
    concerns: ["Dryness"],
    ingredients: ["Beeswax", "Honey extract", "Squalane", "Vitamin E"],
    highlights: ["Short tin", "Not sticky", "Contains beeswax"],
    rating: 4.8,
    reviewCount: 256,
    reviews: [
      {
        author: "Elena D.",
        location: "Madrid",
        quote: "I stopped buying balms by the handful. This one lasts the season.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1596462502278-27bfdc403348"),
      photo("photo-1608571423902-eed4a5ad8108"),
    ],
    featured: false,
    badge: null,
    createdAt: "2024-09-01",
    variants: [
      { id: "var_lip_8", label: "8 ml", price: 1600, compareAt: null, sku: "ORR-LIP-8", stock: 40 },
    ],
  },
  {
    id: "prd_first_light",
    slug: "first-light-set",
    name: "First Light Set",
    eyebrow: "Sets · Ritual",
    summary: "The morning four: cleanser, essence, serum, and mineral veil. Travel sizes, one routine.",
    description:
      "For someone starting with Orris, or for a bag that cannot hold the full sizes. Morning Veil 50 ml, Quiet Water 30 ml, Orris Root 15 ml, Mineral Day Veil 15 ml. The set is priced below the four bought apart.",
    story:
      "We packed this after too many emails asking which four to buy first. It is the morning, in order, and nothing else.",
    howTo: "Cleanse, pat on essence, press in serum, finish with Day Veil. The insert in the box has the order printed once, without a diagram.",
    scent: "Mostly the serum’s soft iris. The rest is quiet.",
    category: "Sets",
    concerns: ["Dullness", "Dryness", "Sensitivity"],
    ingredients: ["Iris root extract", "Niacinamide", "Ceramides", "Zinc oxide", "Centella"],
    highlights: ["Four travel sizes", "The morning, in order", "Saves $28"],
    rating: 4.9,
    reviewCount: 87,
    reviews: [
      {
        author: "Amelia V.",
        location: "Porto",
        quote: "I travelled with the set and did not miss the full sizes. I have since bought the bottles.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1612817288484-6f916006741a"),
      photo("photo-1556228720-195a672e8a03"),
    ],
    featured: true,
    badge: "Save $28",
    createdAt: "2025-11-20",
    variants: [
      { id: "var_set_morning", label: "Morning set", price: 11800, compareAt: 14600, sku: "ORR-SET-AM", stock: 15 },
    ],
  },
  {
    id: "prd_eye_bright",
    slug: "eye-bright-concentrate",
    name: "Eye Bright Concentrate",
    eyebrow: "Treat · Eyes",
    summary: "Caffeine, bakuchiol, and a peptide. A small pump for the part of the face that shows sleep first.",
    description:
      "Light enough to wear under Day Veil. Bakuchiol instead of retinol, so it can sit in a morning routine. It will not erase a decade. It does make the morning look less announced.",
    story:
      "Inês refused an eye cream for two years. This exists because the serum, used up to the lash line, was not quite enough for the people who write to us about late edits.",
    howTo: "A half pump, tapped under each eye in the morning. It can follow essence and replace serum in that zone.",
    scent: "Unscented.",
    category: "Treat",
    concerns: ["Fine lines", "Dullness"],
    ingredients: ["Bakuchiol", "Caffeine", "Peptide", "Squalane", "Ceramides"],
    highlights: ["Bakuchiol, not retinol", "Morning safe", "Half pump is enough"],
    rating: 4.6,
    reviewCount: 74,
    reviews: [
      {
        author: "Noah L.",
        location: "Austin",
        quote: "I use it on deadline weeks. The puffiness is quieter. The lines are still mine.",
        rating: 4,
      },
    ],
    images: [
      photo("photo-1631730486572-226d1f595b68"),
      photo("photo-1620916566398-39f1143ab7be"),
    ],
    featured: false,
    badge: "New",
    createdAt: "2026-07-02",
    variants: [
      { id: "var_eye_15", label: "15 ml", price: 4800, compareAt: null, sku: "ORR-EYE-15", stock: 5 },
    ],
  },
  {
    id: "prd_fig_body",
    slug: "fig-body-oil",
    name: "Fig Body Oil",
    eyebrow: "Moisturize · Body",
    summary: "A dry body oil of fig leaf, squalane, and sweet almond. It sinks in before you dress.",
    description:
      "For arms, legs, and the ends of the day. Fig leaf gives it a green, milky smell. It is not the face oil. Sweet almond is in the base, so skip it if you avoid nuts.",
    story:
      "The fig tree in the courtyard drops leaves on the packing table every September. The oil is the only body product we make, and we make it then.",
    howTo: "On damp skin, after a shower. Four drops a leg is plenty. Wait a minute before clothes.",
    scent: "Green fig leaf and a milky skin note.",
    category: "Moisturize",
    concerns: ["Dryness"],
    ingredients: ["Squalane", "Sweet almond", "Fig leaf", "Jojoba", "Vitamin E"],
    highlights: ["Dry oil finish", "Fig leaf", "Contains almond"],
    rating: 4.7,
    reviewCount: 133,
    reviews: [
      {
        author: "Inês C.",
        location: "Lisbon",
        quote: "We bottle this when the courtyard fig starts to drop. It is the smell of packing week.",
        rating: 5,
      },
    ],
    images: [
      photo("photo-1608248543803-ba4f8c70ae0b"),
      photo("photo-1612817288484-6f916006741a"),
    ],
    featured: false,
    badge: null,
    createdAt: "2025-09-14",
    variants: [
      { id: "var_fig_100", label: "100 ml", price: 4400, compareAt: null, sku: "ORR-FIG-100", stock: 18 },
      { id: "var_fig_200", label: "200 ml", price: 6200, compareAt: null, sku: "ORR-FIG-200", stock: 2 },
    ],
  },
];

export const getSeedProduct = (slug: string) =>
  products.find((product) => product.slug === slug) ?? null;

export const priceRange = (product: Product) => {
  const prices = product.variants.map((variant) => variant.price);
  return { low: Math.min(...prices), high: Math.max(...prices) };
};
