"use client";

import { useState } from "react";
import GradeBadge from "./ui/GradeBadge";
import { useCourses, useDeleteCourse } from "@/hooks/useCourses";
import { GRADE_POINTS, SEMESTERS } from "@/lib/constants";
import type { Course, Semester } from "@/lib/types";

interface Props {
  onOpenAdd: () => void;
  onOpenEdit: (course: Course) => void;
}

export default function Courses({ onOpenAdd, onOpenEdit }: Props) {
  const { data: courses = [] } = useCourses();
  const deleteCourse = useDeleteCourse();
  const [selectedSem, setSelectedSem] = useState<"All" | Semester>("All");

  const filtered =
    selectedSem === "All" ? courses : courses.filter((c) => c.semester === selectedSem);

  const semFilters: ("All" | Semester)[] = ["All", ...SEMESTERS.filter((s) =>
    courses.some((c) => c.semester === s)
  )];

  return (
    <div style={{ animation: "fadeUp 0.25s ease" }}>
      {/* Semester filter pills */}
      <div
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          paddingBottom: 4,
          marginBottom: 14,
          scrollbarWidth: "none",
        }}
      >
        {semFilters.map((s) => {
          const active = selectedSem === s;
          return (
            <button
              key={s}
              onClick={() => setSelectedSem(s)}
              style={{
                padding: "8px 14px",
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: "nowrap",
                background: active ? "#6366f1" : "#0e0e1a",
                color: active ? "#fff" : "#3d3d5c",
                border: `1px solid ${active ? "#6366f1" : "#1e1e30"}`,
                borderRadius: 12,
                cursor: "pointer",
                fontFamily: "inherit",
                boxShadow: active ? "0 4px 12px rgba(99,102,241,0.4)" : "none",
                transition: "all 0.15s",
                flexShrink: 0,
              }}
            >
              {s === "All" ? "All" : s.replace("Semester ", "Sem ")}
            </button>
          );
        })}
      </div>

      {/* Add button */}
      <button
        onClick={onOpenAdd}
        style={{
          width: "100%",
          padding: 14,
          background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
          color: "#fff",
          fontSize: 14,
          fontWeight: 700,
          marginBottom: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          boxShadow: "0 6px 20px rgba(99,102,241,0.4)",
          border: "none",
          borderRadius: 12,
          cursor: "pointer",
          fontFamily: "inherit",
          transition: "all 0.15s",
        }}
      >
        <span style={{ fontSize: 20, lineHeight: 1, fontWeight: 300 }}>+</span>
        Add New Course
      </button>

      {/* Course list */}
      {filtered.map((c) => (
        <div
          key={c.id}
          onClick={() => onOpenEdit(c)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 10px",
            marginBottom: 2,
            borderRadius: 14,
            cursor: "pointer",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLDivElement).style.background = "#13131f")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLDivElement).style.background = "transparent")
          }
        >
          <GradeBadge grade={c.grade} size="md" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#e2e8f0",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {c.name}
            </div>
            <div style={{ fontSize: 11, color: "#3d3d5c", marginTop: 2 }}>
              {c.code} · {c.credits} cr · {c.semester}
            </div>
          </div>
          <div
            style={{
              textAlign: "right",
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 13,
                color: "#64748b",
              }}
            >
              {c.credits * (GRADE_POINTS[c.grade] || 0)}pts
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteCourse.mutate(c.id);
              }}
              style={{
                background: "rgba(239,68,68,0.1)",
                color: "#ef4444",
                fontSize: 11,
                padding: "3px 8px",
                fontWeight: 700,
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.15s",
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", color: "#3d3d5c", padding: 40, fontSize: 14 }}>
          No courses here. Add one! 📚
        </div>
      )}
    </div>
  );
}
