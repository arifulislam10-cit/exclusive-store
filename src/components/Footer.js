import Link from "next/link";
import Image from "next/image";
import { Send } from "lucide-react";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./SocialIcons";
const columns = [
  {
    title: "Support",
    items: [
  "111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.",
  "exclusive@gmail.com",
  "+88015-88888-9999",
],
  },
  {
    title: "Account",
    links: [
      { label: "My Account", href: "/account" },
      { label: "Login / Register", href: "/login" },
      { label: "Cart", href: "/cart" },
      { label: "Wishlist", href: "#" },
      { label: "Shop", href: "/products" },
    ],
  },
  {
    title: "Quick Link",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms Of Use", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <h3 className="mb-6 text-2xl font-bold">Exclusive</h3>
          <p className="mb-4 text-lg font-medium">Subscribe</p>
          <p className="mb-4">Get 10% off your first order</p>
          <div className="flex items-center rounded border border-white px-3 py-2">
            <input
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm outline-none placeholder:text-white/50"
            />
            <Send size={20} />
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-6 text-xl font-medium">{col.title}</h3>
            <ul className="space-y-4 text-white/90">
              {col.items?.map((t) => (
                <li key={t}>{t}</li>
              ))}
              {col.links?.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
  <h3 className="mb-6 text-xl font-medium">Download App</h3>
  <p className="mb-2 text-xs font-medium text-white/70">
    Save $3 with App New User Only
  </p>
  <div className="flex items-center gap-2">
    <Image src="/images/qrcode.png" alt="QR code" width={80} height={80} />
    <div className="flex flex-col gap-1">
      <Image src="/images/googleplay.png" alt="Google Play" width={110} height={40} />
      <Image src="/images/appstore.png" alt="App Store" width={110} height={40} />
    </div>
  </div>
  <div className="mt-6 flex gap-6">
   <a href="#" aria-label="Facebook"><FacebookIcon /></a>
<a href="#" aria-label="Twitter"><TwitterIcon /></a>
<a href="#" aria-label="Instagram"><InstagramIcon /></a>
<a href="#" aria-label="LinkedIn"><LinkedinIcon /></a>
  </div>
</div>
      </div>

      <div className="border-t border-white/20 py-4 text-center text-sm text-white/50">
       © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}