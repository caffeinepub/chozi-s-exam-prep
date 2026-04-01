import type React from "react";
import { createContext, useContext, useState } from "react";

export type Grade = "9" | "12";

interface GradeContextType {
  grade: Grade;
  setGrade: (g: Grade) => void;
}

const GradeContext = createContext<GradeContextType>({
  grade: "9",
  setGrade: () => {},
});

export function GradeProvider({ children }: { children: React.ReactNode }) {
  const [grade, setGrade] = useState<Grade>("9");
  return (
    <GradeContext.Provider value={{ grade, setGrade }}>
      {children}
    </GradeContext.Provider>
  );
}

export function useGrade() {
  return useContext(GradeContext);
}
