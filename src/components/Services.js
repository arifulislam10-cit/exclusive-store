import { Truck, Headphones, ShieldCheck } from "lucide-react";

const items = [
  { icon: Truck, title: "FREE AND FAST DELIVERY", text: "Free delivery for all orders over $140" },
  { icon: Headphones, title: "24/7 CUSTOMER SERVICE", text: "Friendly 24/7 customer support" },
  { icon: ShieldCheck, title: "MONEY BACK GUARANTEE", text: "We return money within 30 days" },
];

export default function Services() {
  return (
    <section className="mt-20 grid gap-10 text-center sm:grid-cols-3">
      {items.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex flex-col items-center">
          <span className="mb-5 rounded-full bg-black/30 p-3">
            <span className="flex rounded-full bg-black p-3 text-white">
              <Icon size={32} />
            </span>
          </span>
          <h3 className="mb-2 text-xl font-semibold">{title}</h3>
          <p className="text-sm">{text}</p>
        </div>
      ))}
    </section>
  );
}