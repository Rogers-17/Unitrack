"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as storage from "@/lib/storage";
import type { Course, CourseFormData } from "@/lib/types";

export const COURSES_KEY = ["courses"] as const;
export const STUDENT_KEY = ["student"] as const;

// ── Courses ────────────────────────────────────────────────
export function useCourses() {
  return useQuery({
    queryKey: COURSES_KEY,
    queryFn: storage.getCourses,
    staleTime: Infinity,   // localStorage is sync — never stale
  });
}

export function useAddCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CourseFormData) => {
      const course = storage.addCourse(data);
      return Promise.resolve(course);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: COURSES_KEY }),
  });
}

export function useUpdateCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (course: Course) => {
      const updated = storage.updateCourse(course);
      return Promise.resolve(updated);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: COURSES_KEY }),
  });
}

export function useDeleteCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => {
      const updated = storage.deleteCourse(id);
      return Promise.resolve(updated);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: COURSES_KEY }),
  });
}

// ── Student ────────────────────────────────────────────────
export function useStudent() {
  return useQuery({
    queryKey: STUDENT_KEY,
    queryFn: storage.getStudent,
    staleTime: Infinity,
  });
}

export function useUpdateStudent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (student: import("@/lib/types").Student) => {
      storage.saveStudent(student);
      return Promise.resolve(student);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: STUDENT_KEY }),
  });
}
