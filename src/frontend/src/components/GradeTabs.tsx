import { useGrade } from "../contexts/GradeContext";

export function GradeTabs() {
  const { grade, setGrade } = useGrade();

  return (
    <div className="flex justify-center mb-8">
      <div
        className="flex rounded-full p-1"
        style={{
          background: "oklch(0.17 0.075 295)",
          border: "1px solid oklch(0.24 0.07 295)",
        }}
        data-ocid="grade.tab"
      >
        {(["9", "12"] as const).map((g) => (
          <button
            type="button"
            key={g}
            onClick={() => setGrade(g)}
            className="px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-200"
            style={{
              background: grade === g ? "var(--gold)" : "transparent",
              color:
                grade === g ? "oklch(0.13 0.065 295)" : "oklch(0.73 0.04 295)",
              boxShadow:
                grade === g ? "0 2px 12px oklch(0.76 0.11 72 / 0.4)" : "none",
            }}
          >
            Grade {g}
          </button>
        ))}
      </div>
    </div>
  );
}
