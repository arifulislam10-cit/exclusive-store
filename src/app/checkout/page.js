import Image from "next/image";
import Link from "next/link";

const fields = [
  "First Name*",
  "Company Name",
  "Street Address*",
  "Apartment, floor, etc. (optional)",
  "Town/City*",
  "Phone Number*",
  "Email Address*",
];

const items = [
  { name: "LCD Monitor", image: "/images/monitor.png", price: 650 },
  { name: "H1 Gamepad", image: "/images/gamepad.png", price: 1100 },
];

export default function CheckoutPage() {
  const subtotal = items.reduce((s, i) => s + i.price, 0);

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-16 text-sm text-black/50">
        <Link href="/">Home</Link> / <Link href="/cart">Cart</Link> /{" "}
        <span className="text-black">Checkout</span>
      </p>

      <h1 className="mb-10 text-4xl font-medium">Billing Details</h1>

      <div className="grid gap-16 lg:grid-cols-2">
        <form className="space-y-6">
          {fields.map((f) => (
            <div key={f}>
              <label className="mb-2 block text-black/50">{f}</label>
              <input className="w-full rounded bg-soft px-4 py-3 outline-none" />
            </div>
          ))}
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-5 w-5 accent-brand" />
            Save this information for faster check-out next time
          </label>
        </form>

        <div className="max-w-[527px]">
          <div className="space-y-6">
            {items.map((i) => (
              <div key={i.name} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Image src={i.image} alt={i.name} width={54} height={54} className="object-contain" />
                  {i.name}
                </div>
                <span>${i.price}</span>
              </div>
            ))}
          </div>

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

          <div className="mt-8 flex gap-4">
            <input
              placeholder="Coupon Code"
              className="w-64 rounded border border-black/40 px-5 py-4 outline-none"
            />
            <button className="rounded bg-brand px-10 py-4 font-medium text-white">
              Apply Coupon
            </button>
          </div>

          <button className="mt-8 rounded bg-brand px-12 py-4 font-medium text-white">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}