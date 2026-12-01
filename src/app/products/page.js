"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

function List() {
  const params = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const list = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    : products;

  return (
    <>
      <h1 className="mb-10 text-3xl font-semibold">
        {q ? `Results for "${q}"` : "All Products"}
      </h1>
      {list.length === 0 ? (
        <p className="py-16 text-center text-black/60">No products found.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`}>
              <ProductCard product={p} />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-10 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Products</span>
      </p>
      <Suspense fallback={null}>
        <List />
      </Suspense>
    </div>
  );
}