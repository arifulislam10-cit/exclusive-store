import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-10 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Products</span>
      </p>
      <h1 className="mb-10 text-3xl font-semibold">All Products</h1>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <Link key={p.id} href={`/products/${p.id}`}>
            <ProductCard product={p} />
          </Link>
        ))}
      </div>
    </div>
  );
}