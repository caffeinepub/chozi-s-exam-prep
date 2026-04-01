# Chozi's Exam Prep

## Current State
New project. Backend has empty Motoko actor. No frontend content yet.

## Requested Changes (Diff)

### Add
- Full exam prep platform for Zambian ECZ Grade 9 and Grade 12 students
- Header with graduation cap logo, title "Chozi's Exam Prep", tagline "STUDY SMART. SCORE HIGH."
- Grade selector tabs (Grade 9 / Grade 12) that switch all content
- Countdown timer to ECZ examinations on 18 November 2026
- Subject Progress Trackers for 5 subjects: Zambian Civic Education, Zambian Biology, Zambian Science, Mathematics, History
- Animated circular SVG progress rings with percentage display
- Different progress percentages for Grade 9 vs Grade 12
- "Continue Learning" button per subject
- Practice Quizzes section with 5 quiz cards per grade
- Difficulty indicator (Easy/Medium for Grade 9, Medium/Hard for Grade 12)
- Modal with 3-4 ECZ-style multiple choice questions per subject
- Best score tracking via localStorage
- Confetti animation on 80%+ score
- Recent quiz attempts list
- Footer: "Built for Zambian Students • ECZ Exam Success"

### Modify
Nothing (new project)

### Remove
Nothing

## Implementation Plan
1. Backend: minimal actor (no backend data needed; all quiz state in localStorage)
2. Frontend: single-page React app
   - GradeContext for Grade 9/12 switching
   - Header component with logo and tagline
   - GradeTabs component
   - CountdownTimer component (target: 18 Nov 2026)
   - ProgressCard component with animated SVG circle ring
   - QuizCard and QuizModal components with MCQ logic
   - Confetti animation on 80%+ score
   - RecentAttempts list from localStorage
   - Footer
   - Subject data file with questions per grade
