"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
  { href: "/signup", label: "Sign Up" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="relative border-b border-black/30">
      <div className="mx-auto flex max-w-[1170px] items-center justify-between px-4 py-4 md:py-6">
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

        <div className="flex items-center gap-4 md:gap-5">
          <div className="hidden items-center rounded bg-soft px-5 py-2 lg:flex">
            <input
              placeholder="What are you looking for?"
              className="w-48 bg-transparent text-xs outline-none"
            />
            <Search size={20} />
          </div>
          <Link href="#" aria-label="Wishlist">
            <Heart size={24} />
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative">
            <ShoppingCart size={24} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-xs text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="absolute left-0 right-0 top-full z-50 flex flex-col gap-4 border-t border-black/10 bg-white px-4 py-5 shadow-md md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={pathname === l.href ? "font-semibold text-brand" : ""}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}