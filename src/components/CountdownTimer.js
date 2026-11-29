"use client";

import { useEffect, useState } from "react";

function getTimeLeft(target) {
  const diff = Math.max(target - Date.now(), 0);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer({ days = 3 }) {
  const [target] = useState(() => Date.now() + days * 24 * 60 * 60 * 1000);
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(getTimeLeft(target));
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    { label: "Days", value: time?.days },
    { label: "Hours", value: time?.hours },
    { label: "Minutes", value: time?.minutes },
    { label: "Seconds", value: time?.seconds },
  ];

  return (
    <div className="flex items-end gap-4">
      {items.map((item, i) => (
        <div key={item.label} className="flex items-end gap-4">
          <div>
            <p className="text-xs font-medium">{item.label}</p>
            <p className="text-3xl font-bold text-inherit">
              {time ? String(item.value).padStart(2, "0") : "--"}
            </p>
          </div>
          {i < items.length - 1 && (
            <span className="pb-1 text-2xl font-bold text-brand">:</span>
          )}
        </div>
      ))}
    </div>
  );
}