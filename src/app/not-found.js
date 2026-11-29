import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1170px] flex-col items-center px-4 py-32 text-center">
      <h1 className="mb-10 text-6xl font-medium md:text-8xl">404 Not Found</h1>
      <p className="mb-14">Your visited page not found. You may go home page.</p>
      <Link
        href="/"
        className="rounded bg-brand px-12 py-4 font-medium text-white"
      >
        Back to home page
      </Link>
    </div>
  );
}