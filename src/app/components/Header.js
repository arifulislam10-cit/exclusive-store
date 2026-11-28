"use client";
"use client";
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingCart } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
  { href: "/signup", label: "Sign Up" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/30">
      <div className="mx-auto flex max-w-[1170px] items-center justify-between px-4 py-6">
        <Link href="/" className="text-2xl font-bold">
          Exclusive
        </Link>

        <nav className="hidden gap-12 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`pb-1 ${
                pathname === l.href ? "border-b border-black/50" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden items-center rounded bg-soft px-5 py-2 sm:flex">
            <input
              placeholder="What are you looking for?"
              className="w-48 bg-transparent text-xs outline-none"
            />
            <Search size={20} />
          </div>
          <Link href="#" aria-label="Wishlist">
            <Heart size={24} />
          </Link>
          <Link href="/cart" aria-label="Cart">
            <ShoppingCart size={24} />
          </Link>
        </div>
      </div>
    </header>
  );
}