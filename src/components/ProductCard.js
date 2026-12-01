"use client";

import Image from "next/image";
import { Heart, Eye, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { name, image, price, oldPrice, discount, rating, reviews, isNew, id } =
    product;
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const liked = wishlist.includes(id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const stop = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="group min-w-[240px] flex-1">
      <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-soft">
        {discount && (
          <span className="absolute left-3 top-3 rounded bg-brand px-3 py-1 text-xs text-white">
            -{discount}%
          </span>
        )}
        {isNew && (
          <span className="absolute left-3 top-3 rounded bg-green-500 px-3 py-1 text-xs text-white">
            NEW
          </span>
        )}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            onClick={handleLike}
            className="rounded-full bg-white p-1.5"
            aria-label="Wishlist"
          >
            <Heart
              size={18}
              className={liked ? "fill-brand text-brand" : ""}
            />
          </button>
          <button
            onClick={stop}
            className="rounded-full bg-white p-1.5"
            aria-label="Quick view"
          >
            <Eye size={18} />
          </button>
        </div>
        <Image
          src={image}
          alt={name}
          width={190}
          height={180}
          className="object-contain"
        />
        <button
          onClick={handleAdd}
          className="absolute bottom-0 w-full bg-black py-2 text-white transition md:opacity-0 md:group-hover:opacity-100"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 font-medium">{name}</h3>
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