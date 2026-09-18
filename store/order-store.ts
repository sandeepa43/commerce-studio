"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OrderRecord } from "@/lib/types";

type OrderState = {
  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => {
        if (get().orders.some((item) => item.id === order.id)) return;
        set({ orders: [order, ...get().orders] });
      },
    }),
    { name: "orris-orders" },
  ),
);

export const pendingOrderKey = "orris-pending-order";
