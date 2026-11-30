import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default async function ProductDetails({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-10 text-sm text-black/50">
        <Link href="/">Home</Link> / <Link href="/products">Products</Link> /{" "}
        <span className="text-black">{product.name}</span>
      </p>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative flex h-[450px] items-center justify-center rounded bg-soft">
          <Image src={product.image} alt={product.name} width={350} height={320} className="object-contain" />
        </div>

        <div>
          <h1 className="mb-4 text-2xl font-semibold">{product.name}</h1>
          <div className="mb-4 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-black/30"}
              />
            ))}
            <span className="ml-2 text-sm text-black/50">({product.reviews} Reviews)</span>
          </div>
          <p className="mb-6 text-2xl">${product.price}</p>
          <p className="mb-6 border-b border-black/40 pb-6 text-sm leading-6">
            High quality product with great performance and durability. Perfect for
            everyday use and available with free delivery.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/cart" className="rounded bg-brand px-12 py-3 font-medium text-white">
              Buy Now
            </Link>
          </div>
          <div className="mt-8 rounded border border-black/40 p-5 text-sm">
            <p className="mb-2 font-medium">Free Delivery</p>
            <p className="mb-4">Enter your postal code for Delivery Availability</p>
            <p className="font-medium">Return Delivery</p>
            <p>Free 30 Days Delivery Returns.</p>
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
            <Link key={p.id} href={`/products/${p.id}`}>
              <ProductCard product={p} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}