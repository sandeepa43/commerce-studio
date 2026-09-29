import Link from "next/link";
import { solidButton } from "@/components/styles";

const NotFound = () => (
  <div className="px-5 py-24 lg:px-8">
    <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">404</p>
    <h1 className="mt-3 font-serif text-5xl">That page isn’t on the shelf.</h1>
    <Link href="/shop" className={`${solidButton} mt-8`}>
      Back to the shop
    </Link>
  </div>
);

export default NotFound;
