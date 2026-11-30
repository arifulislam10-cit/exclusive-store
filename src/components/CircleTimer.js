"use client";

import { useEffect, useState } from "react";

function getLeft(target) {
  const diff = Math.max(target - Date.now(), 0);
  return {
    Hours: Math.floor((diff / 3600000) % 24),
    Days: Math.floor(diff / 86400000),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CircleTimer({ days = 5 }) {
  const [target] = useState(() => Date.now() + days * 86400000);
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(getLeft(target));
    const id = setInterval(() => setTime(getLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const order = ["Hours", "Days", "Minutes", "Seconds"];

  return (
    <div className="flex gap-4">
      {order.map((label) => (
        <div
          key={label}
          className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black"
        >
          <span className="text-base font-semibold leading-none">
            {time ? String(time[label]).padStart(2, "0") : "--"}
          </span>
          <span className="mt-1 text-[11px] leading-none">{label}</span>
        </div>
      ))}
    </div>
  );
}