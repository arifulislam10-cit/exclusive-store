"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Scroller({ header, children }) {
  const ref = useRef(null);

  const scroll = (dir) => {
    if (ref.current) {
      ref.current.scrollBy({ left: dir * 300, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {header}
        <div className="mb-10 flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="rounded-full bg-soft p-3"
            aria-label="Previous"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="rounded-full bg-soft p-3"
            aria-label="Next"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <div ref={ref} className="overflow-x-auto pb-4">
        {children}
      </div>
    </>
  );
}