import { useEffect, useState } from "react";

interface Attempt {
  subject: string;
  grade: string;
  score: number;
  date: string;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-ZM", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function RecentAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("chozi_attempts") ?? "[]");
    setAttempts(stored.slice(0, 5));
  }, []);

  return (
    <section className="w-full mb-10">
      <h2 className="text-xl font-bold text-foreground mb-4">
        📋 Recent Attempts
      </h2>
      {attempts.length === 0 ? (
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            background: "oklch(0.16 0.075 295)",
            border: "1px solid oklch(0.24 0.07 295)",
          }}
          data-ocid="attempts.empty_state"
        >
          <p style={{ color: "oklch(0.73 0.04 295)" }}>
            No quiz attempts yet. Start a quiz to see your history!
          </p>
        </div>
      ) : (
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid oklch(0.24 0.07 295)" }}
          data-ocid="attempts.list"
        >
          {attempts.map((a, i) => (
            <div
              key={`${a.subject}-${a.date}`}
              className="flex items-center justify-between px-5 py-4"
              style={{
                background:
                  i % 2 === 0
                    ? "oklch(0.16 0.075 295)"
                    : "oklch(0.18 0.08 295)",
                borderBottom:
                  i < attempts.length - 1
                    ? "1px solid oklch(0.24 0.07 295)"
                    : "none",
              }}
              data-ocid={`attempts.item.${i + 1}`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">
                  {a.subject}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.73 0.04 295)" }}
                >
                  Grade {a.grade} • {formatDate(a.date)}
                </span>
              </div>
              <div
                className="px-4 py-1.5 rounded-full text-sm font-bold"
                style={{
                  background:
                    a.score >= 80
                      ? "oklch(0.73 0.17 145 / 0.2)"
                      : a.score >= 60
                        ? "oklch(0.78 0.12 72 / 0.2)"
                        : "oklch(0.60 0.20 27 / 0.2)",
                  color:
                    a.score >= 80
                      ? "oklch(0.73 0.17 145)"
                      : a.score >= 60
                        ? "oklch(0.78 0.12 72)"
                        : "oklch(0.70 0.20 27)",
                }}
              >
                {a.score}%
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
