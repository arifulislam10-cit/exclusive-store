"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";


const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function CategoryPage() {
  const [active, setActive] = useState("All");
  const list =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-10 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Category</span>
      </p>

      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <aside>
          <h2 className="mb-6 text-xl font-medium">Categories</h2>
          <ul className="space-y-3">
            {categories.map((c) => (
              <li key={c}>
                <button
                  onClick={() => setActive(c)}
                  className={active === c ? "font-semibold text-brand" : ""}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`}>
              <ProductCard product={p} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}