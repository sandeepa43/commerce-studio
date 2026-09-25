import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessView } from "@/components/success-view";

export const metadata: Metadata = {
  title: "Order placed",
  robots: { index: false, follow: false },
};

const SuccessPage = () => (
  <Suspense fallback={<p className="px-5 py-20 text-sm text-muted lg:px-8">Confirming your order…</p>}>
    <SuccessView />
  </Suspense>
);

export default SuccessPage;
