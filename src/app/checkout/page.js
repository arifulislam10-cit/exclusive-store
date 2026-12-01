"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const fields = [
  { key: "name", label: "First Name*" },
  { key: "company", label: "Company Name", optional: true },
  { key: "street", label: "Street Address*" },
  { key: "apt", label: "Apartment, floor, etc. (optional)", optional: true },
  { key: "city", label: "Town/City*" },
  { key: "phone", label: "Phone Number*" },
  { key: "email", label: "Email Address*" },
];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const placeOrder = (e) => {
    e.preventDefault();
    const err = {};
    fields.forEach((f) => {
      if (!f.optional && !(form[f.key] || "").trim())
        err[f.key] = "This field is required";
    });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Enter a valid email";
    setErrors(err);
    if (Object.keys(err).length === 0 && items.length > 0) {
      clearCart();
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="mx-auto max-w-[1170px] px-4 py-28 text-center">
        <h1 className="mb-4 text-3xl font-semibold text-green-600">
          Order placed successfully!
        </h1>
        <p className="mb-8">Thank you for shopping with Exclusive.</p>
        <Link href="/" className="rounded bg-brand px-10 py-4 font-medium text-white">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-16 text-sm text-black/50">
        <Link href="/">Home</Link> / <Link href="/cart">Cart</Link> /{" "}
        <span className="text-black">Checkout</span>
      </p>

      <h1 className="mb-10 text-4xl font-medium">Billing Details</h1>

      <form onSubmit={placeOrder} noValidate className="grid gap-16 lg:grid-cols-2">
        <div className="space-y-6">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="mb-2 block text-black/50">{f.label}</label>
              <input
                value={form[f.key] || ""}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                className="w-full rounded bg-soft px-4 py-3 outline-none"
              />
              {errors[f.key] && (
                <p className="mt-1 text-sm text-brand">{errors[f.key]}</p>
              )}
            </div>
          ))}
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-5 w-5 accent-brand" />
            Save this information for faster check-out next time
          </label>
        </div>

        <div className="max-w-[527px]">
          {items.length === 0 ? (
            <p className="mb-6 text-black/60">
              Your cart is empty.{" "}
              <Link href="/products" className="text-brand underline">
                Shop now
              </Link>
            </p>
          ) : (
            <div className="space-y-6">
              {items.map((i) => (
                <div key={i.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image src={i.image} alt={i.name} width={54} height={54} className="object-contain" />
                    {i.name} × {i.qty}
                  </div>
                  <span>${i.price * i.qty}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex justify-between border-b border-black/40 pb-4">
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

          <div className="mt-4 space-y-4">
            <label className="flex items-center gap-3">
              <input type="radio" name="pay" className="accent-black" /> Bank
            </label>
            <label className="flex items-center gap-3">
              <input type="radio" name="pay" defaultChecked className="accent-black" /> Cash on delivery
            </label>
          </div>

          <button
            type="submit"
            disabled={items.length === 0}
            className="mt-8 rounded bg-brand px-12 py-4 font-medium text-white disabled:opacity-50"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}