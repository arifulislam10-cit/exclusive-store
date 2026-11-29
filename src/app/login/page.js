import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto mt-10 grid max-w-[1305px] items-center gap-10 md:grid-cols-2">
      <div className="relative hidden h-[600px] bg-[#cbe4e8] md:block">
        <Image
          src="/images/login.png"
          alt="Login"
          fill
          className="object-contain"
        />
      </div>

      <div className="mx-auto w-full max-w-[370px] px-4 py-10">
        <h1 className="mb-6 text-4xl font-medium">Log in to Exclusive</h1>
        <p className="mb-10">Enter your details below</p>

        <form className="space-y-8">
          <input
            type="text"
            placeholder="Email or Phone Number"
            className="w-full border-b border-black/40 pb-2 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border-b border-black/40 pb-2 outline-none"
          />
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