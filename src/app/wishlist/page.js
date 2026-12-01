"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { wishlist } = useCart();
  const list = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-10 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Wishlist</span>
      </p>
      <h1 className="mb-10 text-2xl font-medium">Wishlist ({list.length})</h1>

      {list.length === 0 ? (
        <p className="py-16 text-center text-black/60">
          Your wishlist is empty. Click the heart on any product to save it.
        </p>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`}>
              <ProductCard product={p} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}