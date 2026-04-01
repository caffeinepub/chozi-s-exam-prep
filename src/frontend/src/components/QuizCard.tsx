import { useState } from "react";
import { useGrade } from "../contexts/GradeContext";
import type { Subject } from "../data/subjectData";
import { QuizModal } from "./QuizModal";

const DIFFICULTY_STYLES: Record<string, { bg: string; color: string }> = {
  Easy: { bg: "oklch(0.73 0.17 145 / 0.2)", color: "oklch(0.73 0.17 145)" },
  Medium: { bg: "oklch(0.78 0.12 72 / 0.2)", color: "oklch(0.78 0.12 72)" },
  Hard: { bg: "oklch(0.60 0.20 27 / 0.2)", color: "oklch(0.70 0.20 27)" },
};

export function QuizCard({ subject }: { subject: Subject }) {
  const { grade } = useGrade();
  const [open, setOpen] = useState(false);

  const difficulty =
    grade === "9" ? subject.grade9Difficulty : subject.grade12Difficulty;
  const questions =
    grade === "9" ? subject.questions.grade9 : subject.questions.grade12;
  const storageKey = `chozi_best_score_${grade}_${subject.id}`;
  const bestScore = Number.parseInt(
    localStorage.getItem(storageKey) ?? "0",
    10,
  );
  const ds = DIFFICULTY_STYLES[difficulty] ?? DIFFICULTY_STYLES.Medium;

  return (
    <>
      <div
        className="rounded-2xl p-5 flex flex-col gap-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.17 0.075 295), oklch(0.20 0.085 295))",
          border: "1px solid oklch(0.24 0.07 295)",
          boxShadow: "0 4px 24px oklch(0.10 0.04 295 / 0.5)",
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{subject.icon}</span>
            <h3 className="text-sm font-bold text-foreground">
              {subject.name}
            </h3>
          </div>
          <span
            className="px-3 py-1 rounded-full text-xs font-bold shrink-0"
            style={{ background: ds.bg, color: ds.color }}
          >
            {difficulty}
          </span>
        </div>
        <div className="text-xs" style={{ color: "oklch(0.73 0.04 295)" }}>
          {questions.length} Questions
        </div>
        <div className="space-y-1">
          <div
            className="flex justify-between text-xs"
            style={{ color: "oklch(0.73 0.04 295)" }}
          >
            <span>Best Score</span>
            <span className="gold-text font-bold">{bestScore}%</span>
          </div>
          <div
            className="w-full h-1.5 rounded-full"
            style={{ background: "oklch(0.30 0.06 295)" }}
          >
            <div
              className="h-1.5 rounded-full transition-all"
              style={{ width: `${bestScore}%`, background: "var(--gold)" }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-full py-2.5 rounded-full text-sm font-bold transition-all hover:opacity-90 active:scale-95"
          style={{
            background: "var(--gold)",
            color: "oklch(0.13 0.065 295)",
            boxShadow: "0 2px 10px oklch(0.76 0.11 72 / 0.3)",
          }}
          data-ocid="quiz.button"
        >
          Start Quiz
        </button>
      </div>
      <QuizModal
        subject={subject}
        grade={grade}
        questions={questions}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
