import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";
import FlashSales from "@/components/FlashSales";
import Categories from "@/components/Categories";
import BestSelling from "@/components/BestSelling";
import MusicBanner from "@/components/MusicBanner";
import ExploreProducts from "@/components/ExploreProducts";
import NewArrival from "@/components/NewArrival";
import Services from "@/components/Services";

const categories = [
  { name: "Woman's Fashion", sub: ["Dresses", "Tops", "Shoes", "Bags"] },
  { name: "Men's Fashion", sub: ["Shirts", "Jackets", "Shoes", "Watches"] },
  { name: "Electronics" },
  { name: "Home & Lifestyle" },
  { name: "Medicine" },
  { name: "Sports & Outdoor" },
  { name: "Baby's & Toys" },
  { name: "Groceries & Pets" },
  { name: "Health & Beauty" },
];

const heroClass =
  "mt-10 flex min-h-[344px] flex-1 flex-col items-center justify-between overflow-hidden bg-black px-6 py-8 text-white md:flex-row md:px-16 md:py-0";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1170px] px-4">
      <section className="flex flex-col gap-6 md:flex-row">
        <aside className="border-black/30 pt-10 md:w-[217px] md:border-r md:pr-4">
          <ul className="space-y-4">
            {categories.map((c) => (
              <li key={c.name} className="group relative">
                <Link
                  href={`/products?q=${encodeURIComponent(c.name.split(" ")[0])}`}
                  className="flex items-center justify-between"
                >
                  {c.name}
                  {c.sub && <ChevronRight size={18} />}
                </Link>
                {c.sub && (
                  <ul className="absolute left-full top-0 z-30 ml-4 hidden w-44 space-y-2 rounded bg-white p-4 shadow-lg group-hover:block">
                    {c.sub.map((s) => (
                      <li key={s}>
                        <Link
                          href={`/products?q=${encodeURIComponent(s)}`}
                          className="block hover:text-brand"
                        >
                          {s}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </aside>

        <div className={heroClass}>
          <div>
            <div className="mb-5 flex items-center gap-4 text-sm">
              <Image src="/images/apple.svg" alt="Apple" width={40} height={49} />
              iPhone 14 Series
            </div>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Up to 10% <br /> off Voucher
            </h1>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-2 border-b border-white pb-1 font-medium"
            >
              Shop Now <ArrowRight size={20} />
            </Link>
          </div>
          <Image
            src="/images/iphone.png"
            alt="iPhone 14"
            width={400}
            height={300}
            className="mt-6 h-auto w-full max-w-[300px] object-contain md:mt-0 md:max-w-[400px]"
          />
        </div>
      </section>

      <FlashSales />
      <Categories />
      <BestSelling />
      <MusicBanner />
      <ExploreProducts />
      <NewArrival />
      <Services />
    </div>
  );
}