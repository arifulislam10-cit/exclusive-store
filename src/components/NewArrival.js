import Image from "next/image";
import SectionTitle from "./SectionTitle";

function Tile({ img, title, text, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-black text-white ${className}`}>
      <Image src={img} alt={title} fill className="object-contain object-bottom" />
      <div className="absolute bottom-6 left-6 max-w-[250px]">
        <h3 className="mb-2 text-2xl font-semibold">{title}</h3>
        <p className="mb-3 text-sm text-white/80">{text}</p>
        <a href="#" className="border-b border-white/60 font-medium">
          Shop Now
        </a>
      </div>
    </div>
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
          text="Black and White version of the PS5 coming out on sale."
          className="min-h-[400px] lg:min-h-[600px]"
        />
        <div className="grid gap-6">
          <Tile
            img="/images/women.png"
            title="Women's Collections"
            text="Featured woman collections that give you another vibe."
            className="min-h-[280px]"
          />
          <div className="grid gap-6 sm:grid-cols-2">
            <Tile img="/images/speakers.png" title="Speakers" text="Amazon wireless speakers" className="min-h-[280px]" />
            <Tile img="/images/perfume.png" title="Perfume" text="GUCCI INTENSE OUD EDP" className="min-h-[280px]" />
          </div>
        </div>
      </div>
    </section>
  );
}