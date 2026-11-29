import Image from "next/image";
import CountdownTimer from "./CountdownTimer";

export default function MusicBanner() {
  return (
    <section className="mt-20 flex min-h-[500px] flex-col items-center justify-between gap-8 overflow-hidden bg-black px-6 py-10 text-white md:flex-row md:px-14">
      <div>
        <p className="mb-6 font-semibold text-green-400">Categories</p>
        <h2 className="mb-8 max-w-md text-4xl font-semibold leading-snug md:text-5xl">
          Enhance Your Music Experience
        </h2>
        <div className="mb-8 text-white [&_p]:text-white">
          <CountdownTimer days={5} />
        </div>
        <button className="rounded bg-green-500 px-12 py-4 font-medium text-white">
          Buy Now!
        </button>
      </div>
      <Image
        src="/images/jbl.png"
        alt="JBL speaker"
        width={500}
        height={420}
        className="object-contain"
      />
    </section>
  );
}