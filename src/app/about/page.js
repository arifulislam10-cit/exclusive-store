import Image from "next/image";
import Link from "next/link";
import { Store, CircleDollarSign, ShoppingBag, Wallet } from "lucide-react";
import Services from "@/components/Services";

const stats = [
  { icon: Store, value: "10.5k", text: "Sallers active our site" },
  { icon: CircleDollarSign, value: "33k", text: "Mopnthly Produduct Sale", active: true },
  { icon: ShoppingBag, value: "45.5k", text: "Customer active in our site" },
  { icon: Wallet, value: "25k", text: "Anual gross sale in our site" },
];

const team = [
  { name: "Tom Cruise", role: "Founder & Chairman", image: "/images/team1.png" },
  { name: "Emma Watson", role: "Managing Director", image: "/images/team2.png" },
  { name: "Will Smith", role: "Product Designer", image: "/images/team3.png" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-16 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">About</span>
      </p>

      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="mb-8 text-5xl font-semibold">Our Story</h1>
          <p className="mb-6 leading-7">
            Launced in 2015, Exclusive is South Asia&apos;s premier online
            shopping makterplace with an active presense in Bangladesh.
            Supported by wide range of tailored marketing, data and service
            solutions, Exclusive has 10,500 sallers and 300 brands and serves 3
            millioons customers across the region.
          </p>
          <p className="leading-7">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging from consumer.
          </p>
        </div>
        <div className="relative h-[400px] md:h-[560px]">
          <Image src="/images/about.png" alt="About" fill className="object-cover" />
        </div>
      </section>

      <section className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, text, active }) => (
          <div
            key={text}
            className={`flex flex-col items-center rounded border p-8 transition hover:bg-brand hover:text-white ${
              active ? "bg-brand text-white" : "border-black/30"
            }`}
          >
            <span className="mb-4 rounded-full bg-black/30 p-3">
              <span className="flex rounded-full bg-black p-3 text-white">
                <Icon size={30} />
              </span>
            </span>
            <p className="text-3xl font-bold">{value}</p>
            <p className="mt-2 text-center text-sm">{text}</p>
          </div>
        ))}
      </section>

      <section className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((m) => (
          <div key={m.name}>
            <div className="relative mb-6 h-[430px] bg-soft">
              <Image src={m.image} alt={m.name} fill className="object-contain" />
            </div>
            <h3 className="text-3xl font-medium">{m.name}</h3>
            <p className="mt-2">{m.role}</p>
          </div>
        ))}
      </section>

      <Services />
    </div>
  );
}