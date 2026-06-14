import type { Course, Grade, Semester, Student } from "./types";

export const GRADE_POINTS: Record<Grade, number> = {
  A: 4,
  B: 3,
  C: 2,
  D: 1,
  F: 0,
};

export const GRADES: Grade[] = ["A", "B", "C", "D", "F"];

export const SEMESTERS: Semester[] = [
  "Semester I",
  "Semester II",
  "Semester III",
  "Semester IV",
  "Semester V",
  "Semester VI",
  "Semester VII",
  "Semester VIII",
];

export const GRADE_COLOR: Record<Grade, string> = {
  A: "#22c55e",
  B: "#3b82f6",
  C: "#f59e0b",
  D: "#f97316",
  F: "#ef4444",
};

export const GRADE_BG: Record<Grade, string> = {
  A: "#052e16",
  B: "#0c1d3e",
  C: "#2d1a00",
  D: "#1c0a00",
  F: "#2d0000",
};

export const SEM_COLORS = ["#6366f1", "#8b5cf6", "#a78bfa", "#7c3aed", "#6366f1", "#8b5cf6", "#a78bfa", "#7c3aed"];

export const DEFAULT_STUDENT: Student = {
  name: "Mohammed N. Rogers",
  id: "9646",
  major: "BIT",
  year: "2024",
  university: "Starz University",
  totalRequired: 133,
  duration: 4,
};

export const SEED_COURSES: Course[] = [
  { id: 1,  name: "Freshman English I",           code: "ENGL 101",  credits: 3, grade: "B", semester: "Semester I" },
  { id: 2,  name: "Freshman Orientation",          code: "FO 100",    credits: 1, grade: "B", semester: "Semester I" },
  { id: 3,  name: "French Grammar I",              code: "FREN 101",  credits: 3, grade: "B", semester: "Semester I" },
  { id: 4,  name: "Computer Introduction",         code: "INFO 101",  credits: 3, grade: "A", semester: "Semester I" },
  { id: 5,  name: "Pre-Calculus",                  code: "MATH 107",  credits: 4, grade: "A", semester: "Semester I" },
  { id: 6,  name: "Applied Physics",               code: "PHYS 101",  credits: 3, grade: "B", semester: "Semester I" },
  { id: 7,  name: "Introduction to Digital Media", code: "ART 277",   credits: 3, grade: "A", semester: "Semester II" },
  { id: 8,  name: "French Grammar II",             code: "FREN 102",  credits: 3, grade: "C", semester: "Semester II" },
  { id: 9,  name: "Environmental Education",       code: "EE 101",    credits: 3, grade: "A", semester: "Semester II" },
  { id: 10, name: "Freshman English II",           code: "ENGL 102",  credits: 3, grade: "B", semester: "Semester II" },
  { id: 11, name: "Math for Decision Making",      code: "MATH 108",  credits: 4, grade: "A", semester: "Semester II" },
  { id: 12, name: "Digital Media II",              code: "ART 205",   credits: 3, grade: "A", semester: "Semester III" },
  { id: 13, name: "CS & Hardware (Lab)",           code: "INFO 201",  credits: 4, grade: "B", semester: "Semester III" },
  { id: 14, name: "Operating Systems",             code: "INFO 278",  credits: 3, grade: "A", semester: "Semester III" },
  { id: 15, name: "Sophomore English I",           code: "ENGL 201",  credits: 3, grade: "B", semester: "Semester III" },
  { id: 16, name: "Calculus for Business",         code: "MATH 203",  credits: 4, grade: "A", semester: "Semester III" },
  { id: 17, name: "Ethics & Customer Relations",   code: "BEN 202",   credits: 3, grade: "B", semester: "Semester IV" },
  { id: 18, name: "Introduction to Database",      code: "ENGR 286",  credits: 3, grade: "A", semester: "Semester IV" },
  { id: 19, name: "Sophomore English II",          code: "ENGL 202",  credits: 3, grade: "A", semester: "Semester IV" },
  { id: 20, name: "Leadership",                    code: "ENT 266",   credits: 3, grade: "C", semester: "Semester IV" },
  { id: 21, name: "Introduction to Networking",    code: "NET 207",   credits: 3, grade: "C", semester: "Semester IV" },
];
