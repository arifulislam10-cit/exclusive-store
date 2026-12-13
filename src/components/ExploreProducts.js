import Link from "next/link";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function ExploreProducts() {
  const row = products.filter((p) => p.id >= 9 && p.id <= 12);
  const list = [...row, ...row];

  return (
    <section className="mt-20 border-b border-black/20 pb-16">
      <SectionTitle label="Our Products" title="Explore Our Products" />
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, index) => (
          <div key={index}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Link
          href="/products"
          className="rounded bg-brand px-10 py-4 font-medium text-white"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}