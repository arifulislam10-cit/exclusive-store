import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <p className="mb-16 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Contact</span>
      </p>

      <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
        <div className="space-y-8 rounded p-8 shadow-[0_0_10px_rgba(0,0,0,0.12)]">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="rounded-full bg-brand p-3 text-white">
                <Phone size={20} />
              </span>
              <h2 className="font-medium">Call To Us</h2>
            </div>
            <p className="mb-4 text-sm">We are available 24/7, 7 days a week.</p>
            <p className="text-sm">Phone: +8801611112222</p>
          </div>

          <hr />

          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="rounded-full bg-brand p-3 text-white">
                <Mail size={20} />
              </span>
              <h2 className="font-medium">Write To US</h2>
            </div>
            <p className="mb-4 text-sm">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="mb-3 text-sm">Emails: customer@exclusive.com</p>
            <p className="text-sm">Emails: support@exclusive.com</p>
          </div>
        </div>

        <form className="rounded p-8 shadow-[0_0_10px_rgba(0,0,0,0.12)]">
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            <input
              placeholder="Your Name *"
              className="rounded bg-soft px-4 py-3 outline-none"
            />
            <input
              placeholder="Your Email *"
              className="rounded bg-soft px-4 py-3 outline-none"
            />
            <input
              placeholder="Your Phone *"
              className="rounded bg-soft px-4 py-3 outline-none"
            />
          </div>
          <textarea
            placeholder="Your Massage"
            rows={8}
            className="w-full resize-none rounded bg-soft px-4 py-3 outline-none"
          />
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              className="rounded bg-brand px-12 py-4 font-medium text-white"
            >
              Send Massage
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}