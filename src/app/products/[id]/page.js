"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Heart, Truck, RefreshCw, Minus, Plus } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";

const sizes = ["XS", "S", "M", "L", "XL"];
const colours = ["#A0BCE0", "#E07575"];

export default function ProductDetails({ params }) {
  const { id } = use(params);
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("M");
  const [colour, setColour] = useState(colours[1]);
  const [active, setActive] = useState(0);
  const liked = wishlist.includes(product.id);

  const thumbs = [product.image, product.image, product.image, product.image];
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const buyNow = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
  };

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-10 text-sm text-black/50">
        <Link href="/">Account</Link> / <Link href="/products">Gaming</Link> /{" "}
        <span className="text-black">{product.name}</span>
      </p>

      <div className="grid gap-8 lg:grid-cols-[170px_1fr_400px]">
        <div className="order-2 flex gap-4 lg:order-1 lg:flex-col">
          {thumbs.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex h-[138px] w-[170px] items-center justify-center rounded bg-soft ${
                active === i ? "ring-2 ring-brand" : ""
              }`}
            >
              <Image src={t} alt={product.name} width={100} height={100} className="object-contain" />
            </button>
          ))}
        </div>

        <div className="order-1 flex h-[400px] items-center justify-center rounded bg-soft lg:order-2 lg:h-[600px]">
          <Image src={thumbs[active]} alt={product.name} width={446} height={315} className="h-auto w-full max-w-[446px] object-contain" />
        </div>

        <div className="order-3">
          <h1 className="mb-4 text-2xl font-semibold">{product.name}</h1>
          <div className="mb-4 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className={i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-black/30"} />
            ))}
            <span className="ml-2 text-sm text-black/50">({product.reviews} Reviews)</span>
            <span className="ml-3 border-l border-black/40 pl-3 text-sm text-green-500">In Stock</span>
          </div>
          <p className="mb-6 text-2xl">${product.price}.00</p>
          <p className="mb-6 border-b border-black pb-6 text-sm leading-6">
            High quality product with great performance and durability. Easy to use and free delivery available.
          </p>

          <div className="mb-6 flex items-center gap-4">
            <span className="text-xl">Colours:</span>
            {colours.map((c) => (
              <button
                key={c}
                onClick={() => setColour(c)}
                style={{ background: c }}
                className={`h-5 w-5 rounded-full ${colour === c ? "ring-2 ring-black ring-offset-2" : ""}`}
                aria-label="Colour"
              />
            ))}
          </div>

          <div className="mb-6 flex items-center gap-4">
            <span className="text-xl">Size:</span>
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`h-8 w-8 rounded border text-sm ${
                  size === s ? "border-brand bg-brand text-white" : "border-black/40"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mb-10 flex items-center gap-4">
            <div className="flex items-center rounded border border-black/50">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2" aria-label="Decrease">
                <Minus size={18} />
              </button>
              <span className="w-14 border-x border-black/50 py-2 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="rounded-r bg-brand p-2 text-white" aria-label="Increase">
                <Plus size={18} />
              </button>
            </div>
            <Link href="/cart" onClick={buyNow} className="rounded bg-brand px-12 py-2.5 font-medium text-white">
              Buy Now
            </Link>
            <button
              onClick={() => toggleWishlist(product)}
              className="rounded border border-black/50 p-2.5"
              aria-label="Wishlist"
            >
              <Heart size={20} className={liked ? "fill-brand text-brand" : ""} />
            </button>
          </div>

          <div className="rounded border border-black/50">
            <div className="flex items-center gap-4 border-b border-black/50 p-5">
              <Truck size={36} />
              <div>
                <p className="font-medium">Free Delivery</p>
                <p className="text-xs underline">Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5">
              <RefreshCw size={36} />
              <div>
                <p className="font-medium">Return Delivery</p>
                <p className="text-xs">Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <div className="mb-8 flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-brand" />
          <span className="font-semibold text-brand">Related Item</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <div key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}