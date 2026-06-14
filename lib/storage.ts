import type { Course, Student } from "./types";
import { SEED_COURSES, DEFAULT_STUDENT } from "./constants";

const COURSES_KEY = "unitrack_courses";
const STUDENT_KEY = "unitrack_student";
const NEXT_ID_KEY = "unitrack_next_id";

function isBrowser() {
  return typeof window !== "undefined";
}

// ── Courses ────────────────────────────────────────────────
export function getCourses(): Course[] {
  if (!isBrowser()) return SEED_COURSES;
  try {
    const raw = localStorage.getItem(COURSES_KEY);
    if (raw) return JSON.parse(raw) as Course[];
    // First run — seed
    saveCourses(SEED_COURSES);
    return SEED_COURSES;
  } catch {
    return SEED_COURSES;
  }
}

export function saveCourses(courses: Course[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
}

export function addCourse(course: Omit<Course, "id">): Course {
  const courses = getCourses();
  const nextId = getNextId();
  const newCourse: Course = { ...course, id: nextId };
  saveCourses([...courses, newCourse]);
  saveNextId(nextId + 1);
  return newCourse;
}

export function updateCourse(updated: Course): Course[] {
  const courses = getCourses().map((c) => (c.id === updated.id ? updated : c));
  saveCourses(courses);
  return courses;
}

export function deleteCourse(id: number): Course[] {
  const courses = getCourses().filter((c) => c.id !== id);
  saveCourses(courses);
  return courses;
}

// ── Student ────────────────────────────────────────────────
export function getStudent(): Student {
  if (!isBrowser()) return DEFAULT_STUDENT;
  try {
    const raw = localStorage.getItem(STUDENT_KEY);
    if (raw) return JSON.parse(raw) as Student;
    saveStudent(DEFAULT_STUDENT);
    return DEFAULT_STUDENT;
  } catch {
    return DEFAULT_STUDENT;
  }
}

export function saveStudent(student: Student): void {
  if (!isBrowser()) return;
  localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
}

// ── Internal helpers ───────────────────────────────────────
function getNextId(): number {
  if (!isBrowser()) return 100;
  return parseInt(localStorage.getItem(NEXT_ID_KEY) || "100", 10);
}

function saveNextId(id: number): void {
  if (!isBrowser()) return;
  localStorage.setItem(NEXT_ID_KEY, String(id));
}

// ── Reset ──────────────────────────────────────────────────
export function resetAllData(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(COURSES_KEY);
  localStorage.removeItem(STUDENT_KEY);
  localStorage.removeItem(NEXT_ID_KEY);
}

// ── Export / Import ────────────────────────────────────────
export function exportData(): string {
  return JSON.stringify({ courses: getCourses(), student: getStudent() }, null, 2);
}

export function importData(json: string): void {
  const data = JSON.parse(json);
  if (data.courses) saveCourses(data.courses);
  if (data.student) saveStudent(data.student);
}
