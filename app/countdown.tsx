"use client";

import { useEffect, useMemo, useState } from "react";

type CountdownProps = {
  targetDate: string;
  completedTitle: string;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  complete: boolean;
};

function getTimeLeft(target: number): TimeLeft {
  const difference = Math.max(0, target - Date.now());

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
    complete: difference === 0,
  };
}

const units = ["days", "hours", "minutes", "seconds"] as const;

export function Countdown({ targetDate, completedTitle }: CountdownProps) {
  const target = useMemo(() => new Date(targetDate).getTime(), [targetDate]);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(target));
    update();

    const interval = window.setInterval(update, 1_000);
    return () => window.clearInterval(interval);
  }, [target]);

  if (!timeLeft) {
    return <div className="timer timerLoading" aria-label="Loading countdown" />;
  }

  if (timeLeft.complete) {
    return (
      <div className="complete" role="timer" aria-live="polite">
        {completedTitle}
      </div>
    );
  }

  return (
    <div className="timer" role="timer" aria-live="off" aria-atomic="true">
      {units.map((unit, index) => (
        <div className="unitGroup" key={unit}>
          <div className="unit">
            <span className="number">
              {String(timeLeft[unit]).padStart(2, "0")}
            </span>
            <span className="label">{unit}</span>
          </div>
          {index < units.length - 1 && <span className="separator">:</span>}
        </div>
      ))}
    </div>
  );
}
