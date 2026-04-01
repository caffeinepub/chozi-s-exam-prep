export function Header() {
  return (
    <header className="w-full py-8 flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <span className="text-5xl">🎓</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
          Chozi's Exam Prep
        </h1>
      </div>
      <p className="text-sm uppercase tracking-[0.25em] font-semibold gold-text">
        Study Smart. Score High.
      </p>
    </header>
  );
}
