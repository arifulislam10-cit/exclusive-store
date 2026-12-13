"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  User,
  ShoppingBag,
  XCircle,
  Star,
  LogOut,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
  { href: "/signup", label: "Sign Up" },
];

const accountMenu = [
  { href: "/account", label: "Manage My Account", icon: User },
  { href: "/cart", label: "My Order", icon: ShoppingBag },
  { href: "/account", label: "My Cancellations", icon: XCircle },
  { href: "/account", label: "My Reviews", icon: Star },
  { href: "/login", label: "Logout", icon: LogOut },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count, wishlist } = useCart();

  const onSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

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
          <form
            onSubmit={onSearch}
            className="hidden items-center rounded bg-soft px-5 py-2 lg:flex"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="w-48 bg-transparent text-xs outline-none"
            />
            <button type="submit" aria-label="Search">
              <Search size={20} />
            </button>
          </form>

          <Link href="/wishlist" aria-label="Wishlist" className="relative">
            <Heart size={24} />
            {wishlist.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-xs text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link href="/cart" aria-label="Cart" className="relative">
            <ShoppingCart size={24} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-xs text-white">
                {count}
              </span>
            )}
          </Link>

          <div className="relative">
            <button
              onClick={() => setUserOpen(!userOpen)}
              aria-label="Account"
              className={`rounded-full p-1 ${
                userOpen ? "bg-brand text-white" : ""
              }`}
            >
              <User size={24} />
            </button>
            {userOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded bg-black/70 py-3 text-white backdrop-blur">
                {accountMenu.map((m) => (
                  <Link
                    key={m.label}
                    href={m.href}
                    onClick={() => setUserOpen(false)}
                    className="flex items-center gap-4 px-5 py-2 text-sm hover:bg-white/10"
                  >
                    <m.icon size={20} />
                    {m.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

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
          <form
            onSubmit={onSearch}
            className="flex items-center rounded bg-soft px-4 py-2"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button type="submit" aria-label="Search">
              <Search size={20} />
            </button>
          </form>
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