import {
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
} from "lucide-react";
import SectionTitle from "./SectionTitle";

const items = [
  { name: "Phones", icon: Smartphone },
  { name: "Computers", icon: Monitor },
  { name: "SmartWatch", icon: Watch },
  { name: "Camera", icon: Camera },
  { name: "HeadPhones", icon: Headphones },
  { name: "Gaming", icon: Gamepad2 },
];

export default function Categories() {
  return (
    <section className="mt-16 border-b border-black/20 pb-16">
      <SectionTitle label="Categories" title="Browse By Category" />
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className="flex h-36 flex-col items-center justify-center gap-4 rounded border border-black/30 transition hover:bg-brand hover:text-white"
          >
            <Icon size={48} strokeWidth={1.5} />
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}