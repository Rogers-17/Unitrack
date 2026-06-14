"use client";

import { useMemo } from "react";
import { useCourses } from "./useCourses";
import { calcStats } from "@/lib/calculations";

export function useStats() {
  const { data: courses = [] } = useCourses();
  return useMemo(() => calcStats(courses), [courses]);
}
