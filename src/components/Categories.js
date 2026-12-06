import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./SectionTitle";
import Scroller from "./Scroller";

const items = [
  { name: "Phones", icon: "/images/icons/phone.svg" },
  { name: "Computers", icon: "/images/icons/computer.svg" },
  { name: "SmartWatch", icon: "/images/icons/smartwatch.svg" },
  { name: "Camera", icon: "/images/icons/camera.svg" },
  { name: "HeadPhones", icon: "/images/icons/headphone.svg" },
  { name: "Gaming", icon: "/images/icons/gaming.svg" },
];

export default function Categories() {
  return (
    <section className="mt-16 border-b border-black/20 pb-16">
      <Scroller
        header={<SectionTitle label="Categories" title="Browse By Category" />}
      >
        <div className="flex gap-6">
          {items.map(({ name, icon }) => (
            <Link
              key={name}
              href={`/products?q=${encodeURIComponent(name)}`}
              className="group flex h-36 min-w-[170px] flex-1 flex-col items-center justify-center gap-4 rounded border border-black/30 transition hover:border-brand hover:bg-brand hover:text-white"
            >
              <Image
                src={icon}
                alt={name}
                width={56}
                height={56}
                className="brightness-0 transition group-hover:invert"
              />
              {name}
            </Link>
          ))}
        </div>
      </Scroller>
    </section>
  );
}