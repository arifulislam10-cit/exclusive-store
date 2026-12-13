import Link from "next/link";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function BestSelling() {
  const list = products.filter((p) => p.id >= 5 && p.id <= 8);

  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between">
        <SectionTitle label="This Month" title="Best Selling Products" />
        <Link
          href="/products"
          className="mb-10 rounded bg-brand px-10 py-4 font-medium text-white"
        >
          View All
        </Link>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {list.map((p) => (
          <div key={p.id} className="flex min-w-[260px] flex-1">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}