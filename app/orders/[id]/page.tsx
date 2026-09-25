import type { Metadata } from "next";
import { OrdersView } from "@/components/orders-view";

type OrderPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: OrderPageProps): Promise<Metadata> => {
  const { id } = await params;
  return {
    title: id,
    robots: { index: false, follow: false },
  };
};

const OrderPage = async ({ params }: OrderPageProps) => {
  const { id } = await params;
  return <OrdersView focusId={id} />;
};

export default OrderPage;
