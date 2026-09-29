import type { Metadata } from "next";
import Link from "next/link";
import { solidButton } from "@/components/styles";

export const metadata: Metadata = {
  title: "About",
  description: "Orris is a twelve-product skincare house in Lisbon. The shelf is short on purpose.",
  alternates: { canonical: "/about" },
};

const AboutPage = () => (
  <article className="px-5 py-12 lg:px-8 lg:py-16">
    <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">The house</p>
    <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
      A short shelf, kept on purpose.
    </h1>
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="max-w-xl space-y-5 text-base leading-relaxed">
        <p>
          Orris started in a rented room above a tile shop in Lisbon, with one iris extract and a cream that took nine months to stop pilling. The rule has not changed: if a formula does not earn its place, it does not ship.
        </p>
        <p>
          There are twelve products. Cleanser, essence, serum, cream, mineral veil, night oil, mist, clay, lip, eyes, body, and the morning set that holds the first four in travel sizes. We do not make a new scent for each season.
        </p>
        <p>
          Inês Carvalho formulates. The studio packs on Thursdays. Sizes are the sizes we would travel with, and the stock count on each bottle is the stock count.
        </p>
      </div>
      <aside className="h-fit rounded-[1.6rem] bg-paper-raised p-6">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">From the studio</p>
        <dl className="mt-5 grid gap-4 text-sm">
          <div>
            <dt className="text-muted">Ships from</dt>
            <dd className="mt-1">Lisbon, and a small room in Newark for US orders.</dd>
          </div>
          <div>
            <dt className="text-muted">Standard</dt>
            <dd className="mt-1">$6, or free over $75. Four to six business days.</dd>
          </div>
          <div>
            <dt className="text-muted">Express</dt>
            <dd className="mt-1">$14. One to two business days.</dd>
          </div>
          <div>
            <dt className="text-muted">Returns</dt>
            <dd className="mt-1">Unopened, within 30 days. Write to studio@orris.studio.</dd>
          </div>
        </dl>
        <Link href="/shop" className={`${solidButton} mt-6`}>
          Shop the twelve
        </Link>
      </aside>
    </div>
  </article>
);

export default AboutPage;
