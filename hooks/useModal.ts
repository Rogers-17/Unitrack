"use client";

import { useState, useCallback } from "react";
import type { Course } from "@/lib/types";

export function useCourseModal() {
  const [open, setOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Course | null>(null);

  const openAdd = useCallback(() => {
    setEditTarget(null);
    setOpen(true);
  }, []);

  const openEdit = useCallback((course: Course) => {
    setEditTarget(course);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setEditTarget(null);
  }, []);

  return { open, editTarget, openAdd, openEdit, close };
}
