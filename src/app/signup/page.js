import Image from "next/image";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="mx-auto mt-10 grid max-w-[1305px] items-center gap-10 md:grid-cols-2">
      <div className="relative hidden h-[600px] bg-[#cbe4e8] md:block">
        <Image
          src="/images/login.png"
          alt="Sign up"
          fill
          className="object-contain"
        />
      </div>

      <div className="mx-auto w-full max-w-[370px] px-4 py-10">
        <h1 className="mb-6 text-4xl font-medium">Create an account</h1>
        <p className="mb-10">Enter your details below</p>

        <form className="space-y-8">
          <input
            type="text"
            placeholder="Name"
            className="w-full border-b border-black/40 pb-2 outline-none"
          />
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