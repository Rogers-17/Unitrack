export interface Course {
  id: number;
  name: string;
  code: string;
  credits: number;
  grade: Grade;
  semester: Semester;
}

export type Grade = "A" | "B" | "C" | "D" | "F";

export type Semester =
  | "Semester I"
  | "Semester II"
  | "Semester III"
  | "Semester IV"
  | "Semester V"
  | "Semester VI"
  | "Semester VII"
  | "Semester VIII";

export interface Student {
  name: string;
  id: string;
  major: string;
  year: string;
  university: string;
  totalRequired: number;
  duration: number;
}

export interface SemesterStats {
  sem: Semester;
  gpa: string;
  credits: number;
  points: number;
  count: number;
  courses: Course[];
}

export interface AppStats {
  totalCredits: number;
  totalPoints: number;
  cgpa: string;
  gradeCounts: Record<Grade, number>;
  semStats: SemesterStats[];
  highest: Course | null;
  lowest: Course | null;
}

export type Tab = "dashboard" | "courses" | "semesters";

export type CourseFormData = Omit<Course, "id">;
