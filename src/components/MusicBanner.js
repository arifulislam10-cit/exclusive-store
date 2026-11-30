import Image from "next/image";
import CircleTimer from "./CircleTimer";

export default function MusicBanner() {
  return (
    <section className="relative mt-20 flex min-h-[500px] items-center overflow-hidden bg-black px-6 text-white md:px-14">
      <div className="relative z-10 py-10">
        <p className="mb-6 font-semibold text-green-400">Categories</p>
        <h2 className="mb-8 max-w-md text-4xl font-semibold leading-snug md:text-5xl">
          Enhance Your Music Experience
        </h2>
        <div className="mb-8">
          <CircleTimer days={5} />
        </div>
        <button className="rounded bg-green-500 px-12 py-4 font-medium text-white">
          Buy Now!
        </button>
      </div>

      <div className="absolute inset-y-0 right-6 hidden w-[45%] items-center md:flex">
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