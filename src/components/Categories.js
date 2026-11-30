import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";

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
      <div className="flex items-end justify-between">
        <SectionTitle label="Categories" title="Browse By Category" />
        <div className="mb-10 flex gap-2">
          <button className="rounded-full bg-soft p-3" aria-label="Previous">
            <ArrowLeft size={20} />
          </button>
          <button className="rounded-full bg-soft p-3" aria-label="Next">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(({ name, icon }) => (
          <button
            key={name}
            className="group flex h-36 flex-col items-center justify-center gap-4 rounded border border-black/30 transition hover:border-brand hover:bg-brand hover:text-white"
          >
            <Image
              src={icon}
              alt={name}
              width={56}
              height={56}
              className="brightness-0 transition group-hover:invert"
            />
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}