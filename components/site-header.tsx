"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/#ritual", label: "Ritual" },
  { href: "/about", label: "About" },
  { href: "/orders", label: "Orders" },
];

export const SiteHeader = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const saved = useWishlistStore((state) => state.ids.length);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link href="/" className="font-serif text-3xl italic leading-none tracking-tight" aria-label="Orris home">
          Orris
        </Link>

        <nav className="hidden items-center gap-8 text-sm lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/shop"
                ? pathname.startsWith("/shop") || pathname.startsWith("/product")
                : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleClose}
                className={cn("transition hover:text-forest", active && "text-forest")}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/wishlist"
            className="relative rounded-full p-2 transition hover:bg-sand"
            aria-label={saved ? `Wishlist, ${saved} saved` : "Wishlist"}
          >
            <Heart className="size-5" aria-hidden />
            {saved > 0 && (
              <span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-clay text-[10px] text-paper">
                {saved}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            className="relative rounded-full p-2 transition hover:bg-sand"
            aria-label={count === 1 ? "Bag, 1 item" : count > 1 ? `Bag, ${count} items` : "Bag"}
          >
            <ShoppingBag className="size-5" aria-hidden />
            {count > 0 && (
              <span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-forest text-[10px] text-paper">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="rounded-full p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={open ? handleClose : handleOpen}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={handleClose} className="block rounded-2xl px-3 py-3 text-lg font-serif hover:bg-sand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
