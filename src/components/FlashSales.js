import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CountdownTimer from "./CountdownTimer";
import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", image: "/images/gamepad.png", price: 120, oldPrice: 160, discount: 40, rating: 5, reviews: 88 },
  { id: 2, name: "AK-900 Wired Keyboard", image: "/images/keyboard.png", price: 960, oldPrice: 1160, discount: 35, rating: 4, reviews: 75 },
  { id: 3, name: "IPS LCD Gaming Monitor", image: "/images/monitor.png", price: 370, oldPrice: 400, discount: 30, rating: 5, reviews: 99 },
  { id: 4, name: "S-Series Comfort Chair", image: "/images/chair.png", price: 375, oldPrice: 400, discount: 25, rating: 4, reviews: 99 },
];

export default function FlashSales() {
  return (
    <section className="mt-20 border-b border-black/20 pb-16">
      <div className="mb-5 flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-brand" />
        <span className="font-semibold text-brand">Today&apos;s</span>
      </div>

      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap items-end gap-10 md:gap-20">
          <h2 className="text-4xl font-semibold">Flash Sales</h2>
          <CountdownTimer days={3} />
        </div>
        <div className="flex gap-2">
          <button className="rounded-full bg-soft p-3" aria-label="Previous">
            <ArrowLeft size={20} />
          </button>
          <button className="rounded-full bg-soft p-3" aria-label="Next">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {products.map((p) => (
          <Link key={p.id} href={`/products/${p.id}`} className="flex flex-1">
            <ProductCard product={p} />
          </Link>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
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