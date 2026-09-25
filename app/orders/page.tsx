import type { Metadata } from "next";
import { OrdersView } from "@/components/orders-view";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

const OrdersPage = () => <OrdersView />;

export default OrdersPage;
