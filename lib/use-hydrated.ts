"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";
import { useWishlistStore } from "@/store/wishlist-store";

const stores = [useCartStore, useWishlistStore, useOrderStore];

const subscribe = (onStoreChange: () => void) => {
  const unsubs = stores.map((store) => store.persist.onFinishHydration(onStoreChange));
  return () => {
    unsubs.forEach((unsubscribe) => unsubscribe());
  };
};

const hydratedOnClient = () => stores.every((store) => store.persist.hasHydrated());

export const useHydrated = () => useSyncExternalStore(subscribe, hydratedOnClient, () => false);
