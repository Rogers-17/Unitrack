import type { Course, AppStats, SemesterStats, Grade } from "./types";
import { GRADE_POINTS, SEMESTERS } from "./constants";

export function calcStats(courses: Course[]): AppStats {
  const totalCredits = courses.reduce((s, c) => s + c.credits, 0);
  const totalPoints = courses.reduce(
    (s, c) => s + c.credits * (GRADE_POINTS[c.grade] ?? 0),
    0
  );
  const cgpa = totalCredits
    ? (totalPoints / totalCredits).toFixed(2)
    : "0.00";

  const gradeCounts = { A: 0, B: 0, C: 0, D: 0, F: 0 } as Record<Grade, number>;
  courses.forEach((c) => {
    if (c.grade in gradeCounts) gradeCounts[c.grade]++;
  });

  const semStats: SemesterStats[] = SEMESTERS.map((sem) => {
    const sc = courses.filter((c) => c.semester === sem);
    const sp = sc.reduce((s, c) => s + c.credits * (GRADE_POINTS[c.grade] ?? 0), 0);
    const scr = sc.reduce((s, c) => s + c.credits, 0);
    return {
      sem,
      gpa: scr ? (sp / scr).toFixed(2) : "-",
      credits: scr,
      points: sp,
      count: sc.length,
      courses: sc,
    };
  });

  const highest =
    courses.length
      ? courses.reduce((best, c) =>
          (GRADE_POINTS[c.grade] ?? 0) >= (GRADE_POINTS[best.grade] ?? 0) ? c : best
        )
      : null;

  const lowest =
    courses.length
      ? courses.reduce((worst, c) =>
          (GRADE_POINTS[c.grade] ?? 0) <= (GRADE_POINTS[worst.grade] ?? 0) ? c : worst
        )
      : null;

  return { totalCredits, totalPoints, cgpa, gradeCounts, semStats, highest, lowest };
}

export function getHonorLabel(cgpa: number): { label: string; color: string } {
  if (cgpa >= 3.7) return { label: "Summa Cum Laude", color: "#f59e0b" };
  if (cgpa >= 3.5) return { label: "Magna Cum Laude", color: "#a78bfa" };
  if (cgpa >= 3.0) return { label: "Cum Laude", color: "#6366f1" };
  if (cgpa >= 2.0) return { label: "Good Standing", color: "#22c55e" };
  return { label: "Academic Probation", color: "#ef4444" };
}
