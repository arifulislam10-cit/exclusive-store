"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", id: "", password: "" });
  const [errors, setErrors] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.id.trim()) err.id = "Email or phone is required";
    else if (
      !/^\S+@\S+\.\S+$/.test(form.id) &&
      !/^\+?\d{10,14}$/.test(form.id)
    )
      err.id = "Enter a valid email or phone number";
    if (form.password.length < 6)
      err.password = "Password must be at least 6 characters";
    setErrors(err);
    if (Object.keys(err).length === 0) router.push("/login");
  };

  return (
    <div className="mx-auto mt-10 grid max-w-[1305px] items-center gap-10 md:grid-cols-2">
      <div className="relative hidden h-[600px] bg-[#cbe4e8] md:block">
        <Image src="/images/login.png" alt="Sign up" fill className="object-contain" />
      </div>

      <div className="mx-auto w-full max-w-[370px] px-4 py-10">
        <h1 className="mb-6 text-4xl font-medium">Create an account</h1>
        <p className="mb-10">Enter your details below</p>

        <form onSubmit={onSubmit} noValidate className="space-y-8">
          <div>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="w-full border-b border-black/40 pb-2 outline-none"
            />
            {errors.name && <p className="mt-1 text-sm text-brand">{errors.name}</p>}
          </div>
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
          <button
            type="submit"
            className="w-full rounded bg-brand py-4 font-medium text-white"
          >
            Create Account
          </button>
          <button
            type="button"
            className="w-full rounded border border-black/40 py-4"
          >
            Sign up with Google
          </button>
          <p className="text-center text-black/70">
            Already have account?{" "}
            <Link href="/login" className="border-b border-black/60 text-black">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}