import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "The north coat", image: "/images/jacket.png", price: 260, oldPrice: 360, rating: 5, reviews: 65 },
  { id: 2, name: "Gucci duffle bag", image: "/images/bag.png", price: 960, oldPrice: 1160, rating: 4, reviews: 65 },
  { id: 3, name: "RGB liquid CPU Cooler", image: "/images/cpu-cooler.png", price: 160, oldPrice: 170, rating: 5, reviews: 65 },
  { id: 4, name: "Small BookSelf", image: "/images/bookshelf.png", price: 360, rating: 5, reviews: 65 },
];

export default function BestSelling() {
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between">
        <SectionTitle label="This Month" title="Best Selling Products" />
        <button className="mb-10 rounded bg-brand px-10 py-4 font-medium text-white">
          View All
        </button>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}