"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const categories = ["All", ...new Set(products.map((p) => p.category))];
const colours = [
  { name: "Red", hex: "#E07575" },
  { name: "Blue", hex: "#A0BCE0" },
  { name: "Black", hex: "#000000" },
];

function List() {
  const params = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();

  const [category, setCategory] = useState("All");
  const [colour, setColour] = useState(null);
  const [perPage, setPerPage] = useState(6);
  const [page, setPage] = useState(1);

  let list = products;
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  if (category !== "All") {
    list = list.filter((p) => p.category === category);
  }

  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const start = (page - 1) * perPage;
  const visible = list.slice(start, start + perPage);

  useEffect(() => {
    setPage(1);
  }, [q, category, perPage]);

  return (
    <div className="grid gap-10 md:grid-cols-[220px_1fr]">
      <aside className="space-y-10">
        <div>
          <h2 className="mb-5 text-lg font-medium">Shop by Category</h2>
          <ul className="space-y-3 text-black/70">
            {categories.map((c) => (
              <li key={c}>
                <button
                  onClick={() => setCategory(c)}
                  className={category === c ? "font-semibold text-brand" : ""}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-lg font-medium">Shop by Color</h2>
          <ul className="space-y-3">
            {colours.map((c) => (
              <li key={c.name}>
                <button
                  onClick={() => setColour(colour === c.name ? null : c.name)}
                  className="flex items-center gap-3"
                >
                  <span
                    style={{ background: c.hex }}
                    className={`h-4 w-4 rounded-full ${
                      colour === c.name ? "ring-2 ring-black ring-offset-2" : ""
                    }`}
                  />
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">
            {q ? `Results for "${q}"` : "All Products"}
          </h1>
          <label className="flex items-center gap-3 text-sm">
            Show:
            <select
              value={perPage}
              onChange={(e) => setPerPage(Number(e.target.value))}
              className="rounded border border-black/30 px-3 py-2"
            >
              <option value={3}>3</option>
              <option value={6}>6</option>
              <option value={9}>9</option>
              <option value={16}>16</option>
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="py-16 text-center text-black/60">No products found.</p>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <div key={p.id}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-14 flex justify-center gap-3">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={`h-10 w-10 rounded ${
                  page === n
                    ? "bg-black text-white"
                    : "border border-black/30"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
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