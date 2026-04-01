import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useGrade } from "../contexts/GradeContext";
import type { Subject } from "../data/subjectData";

const RADIUS = 45;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function CircleRing({ percent }: { percent: number }) {
  const [displayed, setDisplayed] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    setDisplayed(0);
    const start = performance.now();
    const duration = 1200;
    function animate(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplayed(Math.round(eased * percent));
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
    }
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [percent]);

  const offset = CIRCUMFERENCE - (displayed / 100) * CIRCUMFERENCE;

  return (
    <svg
      width="110"
      height="110"
      viewBox="0 0 110 110"
      aria-label={`Progress: ${displayed}%`}
    >
      <title>Progress ring</title>
      <circle
        cx="55"
        cy="55"
        r={RADIUS}
        fill="none"
        stroke="oklch(0.30 0.06 295)"
        strokeWidth="8"
      />
      <circle
        cx="55"
        cy="55"
        r={RADIUS}
        fill="none"
        stroke="oklch(0.76 0.11 72)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={offset}
        transform="rotate(-90 55 55)"
        style={{ transition: "stroke-dashoffset 0.05s linear" }}
      />
      <text
        x="55"
        y="55"
        textAnchor="middle"
        dominantBaseline="central"
        fill="oklch(0.76 0.11 72)"
        fontSize="18"
        fontWeight="bold"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {displayed}%
      </text>
    </svg>
  );
}

export function ProgressCard({ subject }: { subject: Subject }) {
  const { grade } = useGrade();
  const percent =
    grade === "9" ? subject.grade9Progress : subject.grade12Progress;

  return (
    <div
      className="rounded-2xl p-5 flex flex-col items-center gap-3"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.17 0.075 295), oklch(0.20 0.085 295))",
        border: "1px solid oklch(0.24 0.07 295)",
        boxShadow: "0 4px 24px oklch(0.10 0.04 295 / 0.5)",
      }}
    >
      <div className="text-3xl">{subject.icon}</div>
      <CircleRing percent={percent} />
      <h3 className="text-sm font-bold text-center text-foreground">
        {subject.name}
      </h3>
      <button
        type="button"
        onClick={() => toast.info(`Continuing ${subject.name} — coming soon!`)}
        className="mt-1 px-5 py-2 rounded-full text-xs font-bold transition-all hover:opacity-90 active:scale-95"
        style={{
          background: "var(--gold)",
          color: "oklch(0.13 0.065 295)",
          boxShadow: "0 2px 10px oklch(0.76 0.11 72 / 0.3)",
        }}
        data-ocid="progress.button"
      >
        Continue Learning
      </button>
    </div>
  );
}
