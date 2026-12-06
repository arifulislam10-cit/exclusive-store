import Image from "next/image";
import Link from "next/link";
import CircleTimer from "./CircleTimer";

export default function MusicBanner() {
  return (
    <section className="relative mt-20 flex min-h-[500px] flex-col items-center gap-6 overflow-hidden bg-black px-6 py-10 text-white md:flex-row md:px-14 md:py-0">
      <div className="relative z-10 w-full md:w-auto">
        <p className="mb-6 font-semibold text-green-400">Categories</p>
        <h2 className="mb-8 max-w-md text-3xl font-semibold leading-snug md:text-5xl">
          Enhance Your Music Experience
        </h2>
        <div className="mb-8">
          <CircleTimer days={5} />
        </div>
        <Link
          href="/products?q=headphone"
          className="inline-block rounded bg-green-500 px-12 py-4 font-medium text-white"
        >
          Buy Now!
        </Link>
      </div>

      <div className="flex w-full items-center justify-center md:absolute md:inset-y-0 md:right-6 md:w-[45%]">
        <Image
          src="/images/jbl.png"
          alt="JBL speaker"
          width={500}
          height={420}
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}