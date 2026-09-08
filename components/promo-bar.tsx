"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";

export const PromoBar = () => {
  const discountCode = useCartStore((state) => state.discountCode);
  const setDiscountCode = useCartStore((state) => state.setDiscountCode);
  const applied = discountCode === "WELCOME15";

  const handleApply = () => {
    setDiscountCode("WELCOME15");
  };

  return (
    <div className="bg-forest text-paper">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center text-xs tracking-wide">
        <p>Complimentary standard shipping over $75</p>
        <span className="hidden text-paper/40 sm:inline" aria-hidden>
          /
        </span>
        {applied ? (
          <p>WELCOME15 is in your bag</p>
        ) : (
          <button type="button" onClick={handleApply} className="underline decoration-paper/40 underline-offset-4">
            Apply WELCOME15
          </button>
        )}
        <Link href="/shop" className="underline decoration-paper/40 underline-offset-4">
          Shop the house
        </Link>
      </div>
    </div>
  );
};
