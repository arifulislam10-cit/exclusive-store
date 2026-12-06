import Link from "next/link";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", image: "/images/gamepad.png", price: 120, oldPrice: 160, rating: 5, reviews: 65 },
  { id: 2, name: "AK-900 Wired Keyboard", image: "/images/keyboard.png", price: 960, oldPrice: 1160, rating: 4, reviews: 65 },
  { id: 3, name: "IPS LCD Gaming Monitor", image: "/images/monitor.png", price: 370, oldPrice: 400, rating: 5, reviews: 65 },
  { id: 4, name: "S-Series Comfort Chair", image: "/images/chair.png", price: 375, rating: 5, reviews: 65 },
];

export default function BestSelling() {
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between">
        <SectionTitle label="This Month" title="Best Selling Products" />
        <Link
          href="/products"
          className="mb-10 rounded bg-brand px-10 py-4 font-medium text-white"
        >
          View All
        </Link>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {products.map((p) => (
          <div key={p.id} className="flex min-w-[260px] flex-1">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}