import Image from "next/image";
import Link from "next/link";
import { founderNote, marqueeItems, rituals } from "@/data/editorial";
import { priceRange } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { ghostButton, solidButton } from "@/components/styles";
import { formatMoney } from "@/lib/format";
import { getCatalog } from "@/lib/products";
import { concerns } from "@/lib/types";

const HomePage = async () => {
  const { products, source } = await getCatalog();
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const serum = products.find((product) => product.slug === "orris-root-serum") ?? products[0];
  const set = products.find((product) => product.slug === "first-light-set");
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <section className="grid items-end gap-10 px-5 pb-8 pt-10 lg:grid-cols-12 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="lg:col-span-7">
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Lisbon · Est. 2019</p>
          <h1 className="mt-4 max-w-3xl font-serif text-[3.4rem] leading-[0.9] tracking-tight sm:text-8xl">
            Skin that
            <span className="block italic text-forest">asks for less.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Twelve formulas. Iris root, barrier lipids, and cold-pressed oils. Made in small batches, sized honestly, and shipped with the stock count still attached.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className={solidButton}>
              Shop the house
            </Link>
            <Link href={`/product/${serum.slug}`} className={ghostButton}>
              The iris serum
            </Link>
          </div>
        </div>
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
            {serum.images[0] && (
              <Image
                src={serum.images[0]}
                alt={`${serum.name} bottle`}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            )}
          </div>
          <Link
            href={`/product/${serum.slug}`}
            className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 rounded-3xl bg-paper/90 px-4 py-4 backdrop-blur-sm"
          >
            <span>
              <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-muted">{serum.eyebrow}</span>
              <span className="mt-1 block font-serif text-2xl">{serum.name}</span>
            </span>
            <span className="text-sm tabular-nums">From {formatMoney(priceRange(serum).low)}</span>
          </Link>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line py-4">
        <div className="orris-marquee flex w-max gap-8 pr-8">
          {loop.map((item, index) => (
            <span key={`${item}-${index}`} className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="px-5 py-16 lg:px-8 lg:py-20" aria-labelledby="edit-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="edit-heading" className="font-serif text-4xl sm:text-5xl">
            The edit
          </h2>
          <Link href="/shop" className="text-sm underline underline-offset-4">
            All twelve
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} stockSource={source} priority={index === 0} />
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 lg:px-8" aria-labelledby="concern-heading">
        <h2 id="concern-heading" className="font-serif text-4xl">
          Shop by what your skin is doing
        </h2>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5">
          {concerns.map((concern) => (
            <li key={concern} className="border-t border-ink">
              <Link href={`/shop?concern=${encodeURIComponent(concern)}`} className="block py-6 font-serif text-3xl hover:text-forest">
                {concern}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="ritual" className="bg-forest px-5 py-16 text-paper lg:px-8 lg:py-20">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-paper/60">The ritual</p>
        <h2 className="mt-3 max-w-xl font-serif text-5xl leading-[0.95]">Three steps. Then stop.</h2>
        <ol className="mt-12 grid gap-10 lg:grid-cols-3">
          {rituals.map((step) => (
            <li key={step.index}>
              <p className="text-sm text-paper/60">{step.index}</p>
              <h3 className="mt-3 font-serif text-4xl italic">{step.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/75">{step.copy}</p>
              <Link href={step.href} className="mt-5 inline-block text-sm underline decoration-paper/40 underline-offset-4">
                Shop {step.title.toLowerCase()}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <blockquote className="max-w-3xl">
          <p className="font-serif text-4xl leading-tight sm:text-5xl">“{founderNote.quote}”</p>
          <footer className="mt-6 text-sm text-muted">
            {founderNote.name}, {founderNote.role}
          </footer>
        </blockquote>
      </section>

      {set && (
        <section className="mx-5 mb-8 grid overflow-hidden rounded-[2rem] bg-sand lg:mx-8 lg:grid-cols-2">
          <div className="relative min-h-80">
            {set.images[0] && (
              <Image src={set.images[0]} alt={`${set.name} arranged together`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            )}
          </div>
          <div className="flex flex-col justify-center px-6 py-10 lg:px-12">
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">{set.badge}</p>
            <h2 className="mt-3 font-serif text-5xl">{set.name}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{set.summary}</p>
            <p className="mt-4 text-sm tabular-nums">
              {set.variants[0]?.compareAt && (
                <span className="mr-2 text-muted line-through">{formatMoney(set.variants[0].compareAt)}</span>
              )}
              {formatMoney(set.variants[0]?.price ?? 0)}
            </p>
            <Link href={`/product/${set.slug}`} className={`${solidButton} mt-6 w-fit`}>
              See the set
            </Link>
          </div>
        </section>
      )}
    </>
  );
};

export default HomePage;
