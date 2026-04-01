import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import type { Grade } from "../contexts/GradeContext";
import type { Question, Subject } from "../data/subjectData";
import { Confetti } from "./Confetti";

interface Props {
  subject: Subject;
  grade: Grade;
  questions: Question[];
  open: boolean;
  onClose: () => void;
}

type Phase = "quiz" | "result";

export function QuizModal({ subject, grade, questions, open, onClose }: Props) {
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [phase, setPhase] = useState<Phase>("quiz");
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (open) {
      setAnswers(new Array(questions.length).fill(null));
      setPhase("quiz");
      setShowConfetti(false);
    }
  }, [open, questions.length]);

  function handleSelect(qIdx: number, optIdx: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[qIdx] = optIdx;
      return next;
    });
  }

  function handleSubmit() {
    const correct = questions.filter(
      (q, i) => answers[i] === q.correctIndex,
    ).length;
    const pct = Math.round((correct / questions.length) * 100);
    setScore(pct);

    const storageKey = `chozi_best_score_${grade}_${subject.id}`;
    const prev = Number.parseInt(localStorage.getItem(storageKey) ?? "0", 10);
    if (pct > prev) localStorage.setItem(storageKey, String(pct));

    const attempts = JSON.parse(localStorage.getItem("chozi_attempts") ?? "[]");
    attempts.unshift({
      subject: subject.name,
      grade,
      score: pct,
      date: new Date().toISOString(),
    });
    localStorage.setItem(
      "chozi_attempts",
      JSON.stringify(attempts.slice(0, 20)),
    );

    if (pct >= 80) setShowConfetti(true);
    setPhase("result");
  }

  const allAnswered = answers.length > 0 && answers.every((a) => a !== null);

  return (
    <>
      {showConfetti && <Confetti />}
      <Dialog
        open={open}
        onOpenChange={(v) => {
          if (!v) onClose();
        }}
      >
        <DialogContent
          className="max-w-lg max-h-[85vh] overflow-y-auto"
          style={{
            background: "oklch(0.16 0.08 295)",
            border: "1px solid oklch(0.24 0.07 295)",
            color: "oklch(0.96 0.005 285)",
          }}
          data-ocid="quiz.modal"
        >
          <DialogHeader>
            <DialogTitle style={{ color: "oklch(0.96 0.005 285)" }}>
              {subject.icon} {subject.name} Quiz
            </DialogTitle>
          </DialogHeader>

          {phase === "quiz" ? (
            <div className="space-y-6">
              {questions.map((q, qIdx) => (
                <div key={q.text} className="space-y-3">
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "oklch(0.96 0.005 285)" }}
                  >
                    {qIdx + 1}. {q.text}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => handleSelect(qIdx, oIdx)}
                        className="w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all"
                        style={{
                          background:
                            answers[qIdx] === oIdx
                              ? "oklch(0.76 0.11 72 / 0.25)"
                              : "oklch(0.20 0.075 295)",
                          border:
                            answers[qIdx] === oIdx
                              ? "1.5px solid var(--gold)"
                              : "1.5px solid oklch(0.24 0.07 295)",
                          color:
                            answers[qIdx] === oIdx
                              ? "var(--gold)"
                              : "oklch(0.96 0.005 285)",
                        }}
                        data-ocid={`quiz.item.${qIdx + 1}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="w-full py-3 rounded-full text-sm font-bold transition-all hover:opacity-90 disabled:opacity-40"
                style={{
                  background: "var(--gold)",
                  color: "oklch(0.13 0.065 295)",
                }}
                data-ocid="quiz.submit_button"
              >
                Submit Answers
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-5 py-4">
              <div
                className="text-6xl font-extrabold gold-text"
                data-ocid="quiz.success_state"
              >
                {score}%
              </div>
              <p className="text-sm" style={{ color: "oklch(0.73 0.04 295)" }}>
                {score >= 80
                  ? "🎉 Excellent! You scored above 80%!"
                  : score >= 60
                    ? "👍 Good effort! Keep practising."
                    : "📚 Keep studying — you'll improve!"}
              </p>
              <div className="w-full space-y-2">
                {questions.map((q, i) => (
                  <div
                    key={q.text}
                    className="flex items-start gap-2 text-xs p-3 rounded-xl"
                    style={{
                      background:
                        answers[i] === q.correctIndex
                          ? "oklch(0.73 0.17 145 / 0.15)"
                          : "oklch(0.60 0.20 27 / 0.15)",
                      border:
                        answers[i] === q.correctIndex
                          ? "1px solid oklch(0.73 0.17 145 / 0.4)"
                          : "1px solid oklch(0.60 0.20 27 / 0.4)",
                    }}
                  >
                    <span>{answers[i] === q.correctIndex ? "✅" : "❌"}</span>
                    <span style={{ color: "oklch(0.73 0.04 295)" }}>
                      {q.text}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-full text-sm font-bold"
                style={{
                  background: "var(--gold)",
                  color: "oklch(0.13 0.065 295)",
                }}
                data-ocid="quiz.close_button"
              >
                Close
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
