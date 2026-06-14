"use client";

import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import Courses from "@/components/Courses";
import Semesters from "@/components/Semesters";
import BottomNav from "@/components/ui/BottomNav";
import StatusBar from "@/components/ui/StatusBar";
import CourseModal from "@/components/ui/CourseModal";
import { useCourseModal } from "@/hooks/useModal";
import { useStudent } from "@/hooks/useCourses";
import type { Tab } from "@/lib/types";

export default function Home() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const modal = useCourseModal();
  const { data: student } = useStudent();

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2a40; border-radius: 2px; }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        select option { background: #0e0e1a; }
        input, select { transition: border-color 0.15s; }
        input:focus, select:focus {
          outline: none;
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
        }
        button:active { transform: scale(0.96); }
      `}</style>

      <div
        style={{
          fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
          background: "#080810",
          minHeight: "100vh",
          color: "#e2e8f0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 390,
            maxWidth: "100vw",
            minHeight: "100vh",
            background: "#080810",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Status bar */}
          <StatusBar />

          {/* Header */}
          <div style={{ padding: "12px 22px 16px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#6366f1",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: 2,
                  }}
                >
                  {student?.university ?? "University"}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#f8fafc",
                    lineHeight: 1.15,
                  }}
                >
                  Hi, {student?.name.split(" ")[0] ?? "Student"} 👋
                </div>
                <div style={{ fontSize: 12, color: "#3d3d5c", marginTop: 3 }}>
                  {student?.major} · ID {student?.id}
                </div>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  borderRadius: 16,
                  width: 46,
                  height: 46,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
                }}
              >
                🎓
              </div>
            </div>
          </div>

          {/* Tab content */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "0 16px 110px",
            }}
          >
            {tab === "dashboard" && <Dashboard />}
            {tab === "courses" && (
              <Courses onOpenAdd={modal.openAdd} onOpenEdit={modal.openEdit} />
            )}
            {tab === "semesters" && <Semesters />}
          </div>

          {/* Bottom nav */}
          <BottomNav activeTab={tab} onChange={setTab} />
        </div>

        {/* Course Modal */}
        <CourseModal
          open={modal.open}
          editTarget={modal.editTarget}
          onClose={modal.close}
        />
      </div>
    </>
  );
}
