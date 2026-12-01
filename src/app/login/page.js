"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ id: "", password: "" });
  const [errors, setErrors] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.id.trim()) err.id = "Email or phone is required";
    if (form.password.length < 6)
      err.password = "Password must be at least 6 characters";
    setErrors(err);
    if (Object.keys(err).length === 0) router.push("/account");
  };

  return (
    <div className="mx-auto mt-10 grid max-w-[1305px] items-center gap-10 md:grid-cols-2">
      <div className="relative hidden h-[600px] bg-[#cbe4e8] md:block">
        <Image src="/images/login.png" alt="Login" fill className="object-contain" />
      </div>

      <div className="mx-auto w-full max-w-[370px] px-4 py-10">
        <h1 className="mb-6 text-4xl font-medium">Log in to Exclusive</h1>
        <p className="mb-10">Enter your details below</p>

        <form onSubmit={onSubmit} noValidate className="space-y-8">
          <div>
            <input
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              placeholder="Email or Phone Number"
              className="w-full border-b border-black/40 pb-2 outline-none"
            />
            {errors.id && <p className="mt-1 text-sm text-brand">{errors.id}</p>}
          </div>
          <div>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Password"
              className="w-full border-b border-black/40 pb-2 outline-none"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-brand">{errors.password}</p>
            )}
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="rounded bg-brand px-12 py-4 font-medium text-white"
            >
              Log In
            </button>
            <Link href="#" className="text-brand">
              Forget Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}