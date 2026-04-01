import { Toaster } from "@/components/ui/sonner";
import { CountdownTimer } from "./components/CountdownTimer";
import { Footer } from "./components/Footer";
import { GradeTabs } from "./components/GradeTabs";
import { Header } from "./components/Header";
import { ProgressCard } from "./components/ProgressCard";
import { QuizCard } from "./components/QuizCard";
import { RecentAttempts } from "./components/RecentAttempts";
import { GradeProvider } from "./contexts/GradeContext";
import { subjects } from "./data/subjectData";

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster richColors />
      <div className="flex-1 w-full max-w-4xl mx-auto px-4 pb-8">
        <Header />
        <GradeTabs />
        <CountdownTimer />

        {/* Subject Progress */}
        <section className="w-full mb-10">
          <h2 className="text-xl font-bold text-foreground mb-5">
            📊 Subject Progress
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {subjects.map((s) => (
              <ProgressCard key={s.id} subject={s} />
            ))}
          </div>
        </section>

        {/* Practice Quizzes */}
        <section className="w-full mb-10">
          <h2 className="text-xl font-bold text-foreground mb-5">
            🧠 Practice Quizzes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {subjects.map((s) => (
              <QuizCard key={s.id} subject={s} />
            ))}
          </div>
        </section>

        <RecentAttempts />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <GradeProvider>
      <AppContent />
    </GradeProvider>
  );
}
