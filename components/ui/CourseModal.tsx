"use client";

import { useEffect, useState } from "react";
import type { Course, CourseFormData, Grade, Semester } from "@/lib/types";
import { GRADES, SEMESTERS } from "@/lib/constants";
import { useAddCourse, useUpdateCourse } from "@/hooks/useCourses";

interface Props {
  open: boolean;
  editTarget: Course | null;
  onClose: () => void;
}

const EMPTY_FORM: CourseFormData = {
  name: "",
  code: "",
  credits: 3,
  grade: "A",
  semester: "Semester I",
};

export default function CourseModal({ open, editTarget, onClose }: Props) {
  const [form, setForm] = useState<CourseFormData>(EMPTY_FORM);
  const addCourse = useAddCourse();
  const updateCourse = useUpdateCourse();

  useEffect(() => {
    if (editTarget) {
      setForm({
        name: editTarget.name,
        code: editTarget.code,
        credits: editTarget.credits,
        grade: editTarget.grade,
        semester: editTarget.semester,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editTarget, open]);

  const handleSave = () => {
    if (!form.name.trim() || !form.code.trim()) return;
    if (editTarget) {
      updateCourse.mutate({ ...form, id: editTarget.id });
    } else {
      addCourse.mutate(form);
    }
    onClose();
  };

  if (!open) return null;

  const label = (text: string) => (
    <label
      style={{
        fontSize: 10,
        color: "#3d3d5c",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase" as const,
        display: "block",
        marginBottom: 6,
      }}
    >
      {text}
    </label>
  );

  const inputStyle: React.CSSProperties = {
    background: "#0e0e1a",
    border: "1px solid #1e1e30",
    borderRadius: 10,
    color: "#e2e8f0",
    fontFamily: "inherit",
    fontSize: 14,
    padding: "11px 14px",
    width: "100%",
    outline: "none",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        zIndex: 100,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#0e0e1a",
          border: "1px solid #1e1e30",
          borderRadius: "24px 24px 0 0",
          borderBottom: "none",
          width: "100%",
          maxWidth: 390,
          padding: "24px 20px",
          animation: "slideUp 0.3s cubic-bezier(.34,1.2,.64,1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div
          style={{
            width: 40,
            height: 4,
            background: "#1e1e30",
            borderRadius: 2,
            margin: "0 auto 20px",
          }}
        />
        <div
          style={{
            fontSize: 17,
            fontWeight: 800,
            color: "#f8fafc",
            marginBottom: 20,
          }}
        >
          {editTarget ? "Edit Course" : "Add Course"}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            {label("Course Name")}
            <input
              style={inputStyle}
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Freshman English I"
            />
          </div>

          <div>
            {label("Course Code")}
            <input
              style={inputStyle}
              value={form.code}
              onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
              placeholder="e.g. ENGL 101"
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              {label("Credits")}
              <select
                style={inputStyle}
                value={form.credits}
                onChange={(e) =>
                  setForm((p) => ({ ...p, credits: parseInt(e.target.value) }))
                }
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n} style={{ background: "#0e0e1a" }}>
                    {n} cr
                  </option>
                ))}
              </select>
            </div>
            <div>
              {label("Grade")}
              <select
                style={inputStyle}
                value={form.grade}
                onChange={(e) =>
                  setForm((p) => ({ ...p, grade: e.target.value as Grade }))
                }
              >
                {GRADES.map((g) => (
                  <option key={g} value={g} style={{ background: "#0e0e1a" }}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            {label("Semester")}
            <select
              style={inputStyle}
              value={form.semester}
              onChange={(e) =>
                setForm((p) => ({ ...p, semester: e.target.value as Semester }))
              }
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s} style={{ background: "#0e0e1a" }}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: 14,
                background: "#0e0e1a",
                color: "#64748b",
                fontSize: 14,
                border: "1px solid #1e1e30",
                borderRadius: 12,
                cursor: "pointer",
                fontFamily: "inherit",
                fontWeight: 600,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              style={{
                flex: 2,
                padding: 14,
                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
                border: "none",
                borderRadius: 12,
                cursor: "pointer",
                fontFamily: "inherit",
                boxShadow: "0 6px 20px rgba(99,102,241,0.4)",
              }}
            >
              {editTarget ? "Save Changes" : "Add Course"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
