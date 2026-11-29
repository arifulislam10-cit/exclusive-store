import FlashSales from "@/components/FlashSales";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";
import Categories from "@/components/Categories";
import BestSelling from "@/components/BestSelling";
import MusicBanner from "@/components/MusicBanner";
import ExploreProducts from "@/components/ExploreProducts";
import NewArrival from "@/components/NewArrival";
import Services from "@/components/Services";

const categories = [
  { name: "Woman's Fashion", arrow: true },
  { name: "Men's Fashion", arrow: true },
  { name: "Electronics" },
  { name: "Home & Lifestyle" },
  { name: "Medicine" },
  { name: "Sports & Outdoor" },
  { name: "Baby's & Toys" },
  { name: "Groceries & Pets" },
  { name: "Health & Beauty" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-[1170px] px-4">
      <section className="flex flex-col gap-6 md:flex-row">
        
        {/* Sidebar */}
        <aside className="border-black/30 pt-10 md:w-[217px] md:border-r md:pr-4">
          <ul className="space-y-4">
            {categories.map((c) => (
              <li key={c.name}>
                <Link
                  href="/category"
                  className="flex items-center justify-between"
                >
                  {c.name}
                  {c.arrow && <ChevronRight size={18} />}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Hero banner */}
        <div className="mt-10 flex min-h-[344px] flex-1 items-center justify-between overflow-hidden bg-black px-6 text-white md:px-16">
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
            className="hidden object-contain md:block"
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