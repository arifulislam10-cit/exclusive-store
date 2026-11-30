"use client";

import { useState } from "react";
import Link from "next/link";

const menu = [
  { group: "Manage My Account", items: ["My Profile", "Address Book", "My Payment Options"] },
  { group: "My Orders", items: ["My Returns", "My Cancellations"] },
  { group: "My WishList", items: [] },
];

export default function AccountPage() {
  const [tab, setTab] = useState("My Profile");

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      <div className="mb-16 flex flex-wrap justify-between gap-4 text-sm">
        <p className="text-black/50">
          <Link href="/">Home</Link> / <span className="text-black">My Account</span>
        </p>
        <p>
          Welcome! <span className="text-brand">Araf</span>
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-[250px_1fr]">
        <aside className="space-y-6">
          {menu.map((m) => (
            <div key={m.group}>
              <h3 className="mb-3 font-medium">{m.group}</h3>
              <ul className="ml-8 space-y-2 text-black/50">
                {m.items.map((i) => (
                  <li key={i}>
                    <button
                      onClick={() => setTab(i)}
                      className={tab === i ? "text-brand" : ""}
                    >
                      {i}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        <div className="rounded p-8 shadow-[0_0_10px_rgba(0,0,0,0.12)] md:p-10">
          {tab === "My Profile" ? <Profile /> : <Placeholder title={tab} />}
        </div>
      </div>
    </div>
  );
}

function Field({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded bg-soft px-4 py-3 outline-none"
      />
    </div>
  );
}

function Profile() {
  return (
    <form>
      <h2 className="mb-6 text-xl font-medium text-brand">Edit Your Profile</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="First Name" placeholder="Md" />
        <Field label="Last Name" placeholder="Rimel" />
        <Field label="Email" placeholder="rimel1111@gmail.com" />
        <Field label="Address" placeholder="Kingston, 5236, United State" />
      </div>

      <div className="mt-6 space-y-4">
        <label className="block">Password Changes</label>
        <input type="password" placeholder="Current Password" className="w-full rounded bg-soft px-4 py-3 outline-none" />
        <input type="password" placeholder="New Password" className="w-full rounded bg-soft px-4 py-3 outline-none" />
        <input type="password" placeholder="Confirm New Password" className="w-full rounded bg-soft px-4 py-3 outline-none" />
      </div>

      <div className="mt-8 flex items-center justify-end gap-8">
        <button type="button">Cancel</button>
        <button type="submit" className="rounded bg-brand px-10 py-4 font-medium text-white">
          Save Changes
        </button>
      </div>
    </form>
  );
}

function Placeholder({ title }) {
  return (
    <div>
      <h2 className="mb-6 text-xl font-medium text-brand">{title}</h2>
      <p className="text-black/60">No {title.toLowerCase()} yet.</p>
    </div>
  );
}