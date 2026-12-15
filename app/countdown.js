"use client";

import { useEffect, useState } from "react";

function getTimeLeft(date) {
  const seconds = Math.max(0, Math.ceil((Date.parse(`${date}T00:00:00Z`) - Date.now()) / 1000));
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
}

export default function Countdown({ date }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(date));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [date]);

  return (
    <>
      <div className="timer" aria-label="Countdown to your trip">
        {["DAYS", "HOURS", "MINUTES", "SECONDS"].map((unit, index) => (
          <div className="time-unit" key={unit}>
            <span className="number">{timeLeft ? String(timeLeft[index]).padStart(2, "0") : "—"}</span>
            <span className="unit">{unit}</span>
          </div>
        ))}
      </div>
      {timeLeft && timeLeft.every((value) => value === 0) && <p className="arrival">It&apos;s time to ski!</p>}
    </>
  );
}
