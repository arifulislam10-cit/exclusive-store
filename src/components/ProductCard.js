"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { id, name, image, price, oldPrice, discount, rating, reviews, isNew } =
    product;
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const liked = wishlist.includes(id);

  return (
    <div className="group min-w-[240px] flex-1">
      <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-soft">
        <Link
          href={`/products/${id}`}
          className="flex h-full w-full items-center justify-center"
        >
          <Image
            src={image}
            alt={name}
            width={190}
            height={180}
            className="object-contain"
          />
        </Link>

        {discount && (
          <span className="pointer-events-none absolute left-3 top-3 rounded bg-brand px-3 py-1 text-xs text-white">
            -{discount}%
          </span>
        )}
        {isNew && (
          <span className="pointer-events-none absolute left-3 top-3 rounded bg-green-500 px-3 py-1 text-xs text-white">
            NEW
          </span>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className="rounded-full bg-white p-1.5"
            aria-label="Wishlist"
          >
            <Heart size={18} className={liked ? "fill-brand text-brand" : ""} />
          </button>
          <Link
            href={`/products/${id}`}
            className="rounded-full bg-white p-1.5"
            aria-label="Quick view"
          >
            <Eye size={18} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute bottom-0 w-full bg-black py-2 text-white transition md:opacity-0 md:group-hover:opacity-100"
        >
          Add To Cart
        </button>
      </div>

      <Link href={`/products/${id}`}>
        <h3 className="mt-4 font-medium">{name}</h3>
      </Link>
      <p className="mt-2 flex gap-3 font-medium">
        <span className="text-brand">${price}</span>
        {oldPrice && (
          <span className="text-black/50 line-through">${oldPrice}</span>
        )}
      </p>
      <div className="mt-2 flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-black/30"
            }
          />
        ))}
        <span className="ml-2 text-sm font-semibold text-black/50">
          ({reviews})
        </span>
      </div>
    </div>
  );
}