"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const initial = [
  { id: 1, name: "LCD Monitor", image: "/images/monitor.png", price: 650, qty: 1 },
  { id: 2, name: "H1 Gamepad", image: "/images/gamepad.png", price: 550, qty: 2 },
];

export default function CartPage() {
  const [items, setItems] = useState(initial);

  const setQty = (id, qty) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
    );

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-16 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Cart</span>
      </p>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-separate border-spacing-y-6 text-left">
          <thead>
            <tr className="shadow-[0_0_10px_rgba(0,0,0,0.1)]">
              <th className="p-6 font-normal">Product</th>
              <th className="p-6 font-normal">Price</th>
              <th className="p-6 font-normal">Quantity</th>
              <th className="p-6 font-normal">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className="shadow-[0_0_10px_rgba(0,0,0,0.1)]">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <Image src={i.image} alt={i.name} width={54} height={54} className="object-contain" />
                    {i.name}
                  </div>
                </td>
                <td className="p-6">${i.price}</td>
                <td className="p-6">
                  <input
                    type="number"
                    min={1}
                    value={i.qty}
                    onChange={(e) => setQty(i.id, Number(e.target.value))}
                    className="w-20 rounded border border-black/40 px-3 py-2"
                  />
                </td>
                <td className="p-6">${i.price * i.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-4">
        <Link href="/" className="rounded border border-black/40 px-10 py-4 font-medium">
          Return To Shop
        </Link>
        <button className="rounded border border-black/40 px-10 py-4 font-medium">
          Update Cart
        </button>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-10 lg:flex-row">
        <div className="flex h-fit gap-4">
          <input
            placeholder="Coupon Code"
            className="w-64 rounded border border-black/40 px-5 py-4 outline-none"
          />
          <button className="rounded bg-brand px-10 py-4 font-medium text-white">
            Apply Coupon
          </button>
        </div>

        <div className="w-full rounded border-2 border-black p-8 lg:w-[470px]">
          <h2 className="mb-6 text-xl font-medium">Cart Total</h2>
          <div className="flex justify-between border-b border-black/40 pb-4">
            <span>Subtotal:</span>
            <span>${subtotal}</span>
          </div>
          <div className="flex justify-between border-b border-black/40 py-4">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between py-4">
            <span>Total:</span>
            <span>${subtotal}</span>
          </div>
          <div className="flex justify-center">
            <Link href="/checkout" className="rounded bg-brand px-12 py-4 font-medium text-white">
              Procees to checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}