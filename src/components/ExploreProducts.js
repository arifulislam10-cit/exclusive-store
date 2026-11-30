import Link from "next/link";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";

const products = [
  { id: 5, name: "Breed Dry Dog Food", image: "/images/dog-food.png", price: 100, rating: 3, reviews: 35 },
  { id: 6, name: "CANON EOS DSLR Camera", image: "/images/camera.png", price: 360, rating: 4, reviews: 95 },
  { id: 7, name: "ASUS FHD Gaming Laptop", image: "/images/laptop.png", price: 700, rating: 5, reviews: 325 },
  { id: 8, name: "Curology Product Set", image: "/images/skincare.png", price: 500, rating: 4, reviews: 145 },
  { id: 5, name: "Breed Dry Dog Food", image: "/images/dog-food.png", price: 100, rating: 3, reviews: 35 },
  { id: 6, name: "CANON EOS DSLR Camera", image: "/images/camera.png", price: 360, rating: 4, reviews: 95 },
  { id: 7, name: "ASUS FHD Gaming Laptop", image: "/images/laptop.png", price: 700, rating: 5, reviews: 325 },
  { id: 8, name: "Curology Product Set", image: "/images/skincare.png", price: 500, rating: 4, reviews: 145 },
];

export default function ExploreProducts() {
  return (
    <section className="mt-20 border-b border-black/20 pb-16">
      <SectionTitle label="Our Products" title="Explore Our Products" />
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, index) => (
          <Link key={index} href={`/products/${p.id}`}>
            <ProductCard product={p} />
          </Link>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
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