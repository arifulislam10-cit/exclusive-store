import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./SectionTitle";

function Tile({ img, title, className = "" }) {
  return (
    <Link
      href="/products"
      className={`relative block overflow-hidden bg-black ${className}`}
    >
      <Image src={img} alt={title} fill className="object-cover" />
    </Link>
  );
}

export default function NewArrival() {
  return (
    <section className="mt-20">
      <SectionTitle label="Featured" title="New Arrival" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Tile
          img="/images/ps5.png"
          title="PlayStation 5"
          className="min-h-[400px] lg:min-h-[600px]"
        />
        <div className="grid gap-6">
          <Tile
            img="/images/women.png"
            title="Women's Collections"
            className="min-h-[280px]"
          />
          <div className="grid gap-6 sm:grid-cols-2">
            <Tile img="/images/speakers.png" title="Speakers" className="min-h-[280px]" />
            <Tile img="/images/perfume.png" title="Perfume" className="min-h-[280px]" />
          </div>
        </div>
      </div>
    </section>
  );
}