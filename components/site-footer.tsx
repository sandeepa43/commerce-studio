import Link from "next/link";
import { categories } from "@/lib/types";

export const SiteFooter = () => (
  <footer className="mt-20 border-t border-line bg-paper-raised">
    <div className="grid gap-10 px-5 py-14 lg:grid-cols-12 lg:px-8">
      <div className="lg:col-span-5">
        <p className="font-serif text-4xl italic">Orris</p>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
          Twelve formulas, made in small batches in Lisbon. Iris root, barrier lipids, and nothing added to smell expensive.
        </p>
      </div>
      <div className="lg:col-span-3">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Shop</p>
        <ul className="mt-4 grid gap-2 text-sm">
          {categories.map((category) => (
            <li key={category}>
              <Link href={`/shop?category=${category}`} className="hover:text-forest">
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-2">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">House</p>
        <ul className="mt-4 grid gap-2 text-sm">
          <li>
            <Link href="/about" className="hover:text-forest">
              About
            </Link>
          </li>
          <li>
            <Link href="/orders" className="hover:text-forest">
              Order tracking
            </Link>
          </li>
          <li>
            <Link href="/wishlist" className="hover:text-forest">
              Wishlist
            </Link>
          </li>
        </ul>
      </div>
      <div className="lg:col-span-2">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Offers</p>
        <ul className="mt-4 grid gap-2 text-sm text-muted">
          <li>WELCOME15 · 15% off</li>
          <li>GLOW20 · 20% over $80</li>
          <li>FREESHIP · delivery</li>
        </ul>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-5 text-xs text-muted lg:px-8">
      <p>© {new Date().getFullYear()} Orris Studio, Lisbon. A fictional house.</p>
      <p>commerce-studio</p>
    </div>
  </footer>
);
