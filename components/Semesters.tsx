"use client";

import Card from "./ui/Card";
import { useStats } from "@/hooks/useStats";
import { GRADE_COLOR, GRADE_BG, SEM_COLORS } from "@/lib/constants";

export default function Semesters() {
  const stats = useStats();
  const activeSems = stats.semStats.filter((s) => s.count > 0);

  return (
    <div style={{ animation: "fadeUp 0.25s ease" }}>
      {activeSems.length === 0 && (
        <div style={{ textAlign: "center", color: "#3d3d5c", padding: 60, fontSize: 14 }}>
          No semester data yet. Add some courses! 🎓
        </div>
      )}

      {activeSems.map((s, i) => {
        const color = SEM_COLORS[i % SEM_COLORS.length];
        const gpa = parseFloat(s.gpa) || 0;

        return (
          <Card key={s.sem} style={{ padding: 18, marginBottom: 12 }}>
            {/* Semester header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9" }}>
                  {s.sem}
                </div>
                <div style={{ fontSize: 11, color: "#3d3d5c", marginTop: 2 }}>
                  {s.count} courses · {s.credits} credits · {s.points} pts
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 28,
                    fontWeight: 800,
                    color,
                    lineHeight: 1,
                  }}
                >
                  {s.gpa}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#3d3d5c",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  GPA
                </div>
              </div>
            </div>

            {/* GPA bar */}
            <div
              style={{
                background: "#0a0a14",
                borderRadius: 6,
                height: 4,
                marginBottom: 14,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${(gpa / 4) * 100}%`,
                  background: color,
                  borderRadius: 6,
                  boxShadow: `0 0 8px ${color}80`,
                  transition: "width 0.8s ease",
                }}
              />
            </div>

            {/* Courses */}
            {s.courses.map((c) => (
              <div
                key={c.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "9px 0",
                  borderTop: "1px solid #13131f",
                }}
              >
                <div style={{ fontSize: 12, color: "#94a3b8", flex: 1, paddingRight: 8 }}>
                  {c.name}
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}
                >
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      color: "#3d3d5c",
                    }}
                  >
                    {c.credits}cr
                  </span>
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 12,
                      fontWeight: 800,
                      color: GRADE_COLOR[c.grade],
                      background: GRADE_BG[c.grade],
                      padding: "3px 9px",
                      borderRadius: 8,
                      border: `1px solid ${GRADE_COLOR[c.grade]}40`,
                    }}
                  >
                    {c.grade}
                  </span>
                </div>
              </div>
            ))}
          </Card>
        );
      })}
    </div>
  );
}
