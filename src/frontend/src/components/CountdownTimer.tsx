import { useEffect, useState } from "react";

const TARGET = new Date("2026-11-18T00:00:00");

function getTimeLeft() {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const DIGIT_LABELS = ["tens", "ones"];

function Block({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex gap-1">
        {str.split("").map((digit, i) => (
          <div
            key={DIGIT_LABELS[i]}
            className="w-12 h-16 md:w-16 md:h-20 flex items-center justify-center rounded-xl text-3xl md:text-4xl font-extrabold"
            style={{
              background: "oklch(0.14 0.075 295)",
              border: "1px solid oklch(0.24 0.07 295)",
              color: "var(--gold)",
              boxShadow: "0 0 18px oklch(0.76 0.11 72 / 0.15)",
            }}
          >
            {digit}
          </div>
        ))}
      </div>
      <span
        className="text-xs uppercase tracking-widest"
        style={{ color: "oklch(0.73 0.04 295)" }}
      >
        {label}
      </span>
    </div>
  );
}

export function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="w-full mb-10">
      <h2 className="text-center text-lg font-semibold text-foreground mb-4 uppercase tracking-widest">
        ⏳ ECZ Exams Countdown
      </h2>
      <div
        className="rounded-2xl p-6 flex flex-wrap justify-center gap-4 md:gap-8"
        style={{
          background: "oklch(0.16 0.075 295)",
          border: "2px solid var(--gold)",
          boxShadow: "0 0 32px oklch(0.76 0.11 72 / 0.12)",
        }}
      >
        <Block value={time.days} label="Days" />
        <div className="text-3xl font-bold gold-text self-start mt-3">:</div>
        <Block value={time.hours} label="Hours" />
        <div className="text-3xl font-bold gold-text self-start mt-3">:</div>
        <Block value={time.minutes} label="Minutes" />
        <div className="text-3xl font-bold gold-text self-start mt-3">:</div>
        <Block value={time.seconds} label="Seconds" />
      </div>
      <p
        className="text-center text-sm mt-3"
        style={{ color: "oklch(0.73 0.04 295)" }}
      >
        18 November 2026 — ECZ National Examinations
      </p>
    </section>
  );
}
