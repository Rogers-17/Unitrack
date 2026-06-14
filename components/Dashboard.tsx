"use client";

import Card from "./ui/Card";
import GradeBadge from "./ui/GradeBadge";
import { useStats } from "@/hooks/useStats";
import { GRADE_COLOR, GRADE_BG, GRADES, SEM_COLORS } from "@/lib/constants";
import { getHonorLabel } from "@/lib/calculations";
import { useStudent } from "@/hooks/useCourses";

export default function Dashboard() {
  const stats = useStats();
  const { data: student } = useStudent();
  const cgpaNum = parseFloat(stats.cgpa);
  const honor = getHonorLabel(cgpaNum);

  return (
    <div style={{ animation: "fadeUp 0.25s ease" }}>
      {/* CGPA Hero Arc */}
      <Card
        style={{
          padding: "24px 20px",
          marginBottom: 12,
          background: "linear-gradient(145deg, #0e0e1a 0%, #131325 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* glow orb */}
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            fontSize: 11,
            color: "#3d3d5c",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Cumulative GPA
        </div>

        {/* SVG Arc */}
        <div style={{ position: "relative", width: 200, height: 105, margin: "0 auto" }}>
          <svg width="200" height="105" viewBox="0 0 200 105">
            <path
              d="M15 100 A85 85 0 0 1 185 100"
              fill="none"
              stroke="#1a1a2e"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M15 100 A85 85 0 0 1 185 100"
              fill="none"
              stroke="url(#gpaGrad)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(cgpaNum / 4) * 266.9} 266.9`}
              style={{ transition: "stroke-dasharray 0.8s ease" }}
            />
            <defs>
              <linearGradient id="gpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
          </svg>
          <div
            style={{
              position: "absolute",
              bottom: 4,
              left: 0,
              right: 0,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                fontFamily: "'Space Mono', monospace",
                background: "linear-gradient(90deg,#818cf8,#22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                lineHeight: 1,
              }}
            >
              {stats.cgpa}
            </div>
            <div style={{ fontSize: 11, color: "#3d3d5c", marginTop: 2 }}>out of 4.00</div>
          </div>
        </div>

        {/* Honor label */}
        <div style={{ textAlign: "center", marginTop: 8, marginBottom: 4 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: honor.color,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {honor.label}
          </span>
        </div>

        {/* Quick stats */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: 18,
            paddingTop: 16,
            borderTop: "1px solid #1a1a2e",
          }}
        >
          {[
            { l: "Credits", v: stats.totalCredits, c: "#818cf8" },
            { l: "Points", v: stats.totalPoints, c: "#f59e0b" },
            { l: "Courses", v: stats.semStats.reduce((a, s) => a + s.count, 0), c: "#22c55e" },
          ].map((k) => (
            <div key={k.l} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 20,
                  fontWeight: 700,
                  color: k.c,
                }}
              >
                {k.v}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "#3d3d5c",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {k.l}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Graduation progress */}
      {student && (
        <Card style={{ padding: "18px 16px", marginBottom: 12 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#3d3d5c",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: 12,
            }}
          >
            Graduation Progress
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <span style={{ fontSize: 12, color: "#64748b" }}>
              {stats.totalCredits} / {student.totalRequired} credits
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                color: "#6366f1",
                fontWeight: 700,
              }}
            >
              {Math.min(Math.round((stats.totalCredits / student.totalRequired) * 100), 100)}%
            </span>
          </div>
          <div
            style={{
              background: "#0a0a14",
              borderRadius: 6,
              height: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min((stats.totalCredits / student.totalRequired) * 100, 100)}%`,
                background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
                borderRadius: 6,
                boxShadow: "0 0 12px rgba(99,102,241,0.4)",
                transition: "width 0.8s ease",
              }}
            />
          </div>
        </Card>
      )}

      {/* Semester GPA bars */}
      <Card style={{ padding: "18px 16px", marginBottom: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#3d3d5c",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 16,
          }}
        >
          Semester GPA Trend
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 90 }}>
          {stats.semStats
            .filter((s) => s.count > 0)
            .map((s, i) => {
              const gpa = parseFloat(s.gpa) || 0;
              const h = (gpa / 4) * 72 + 8;
              const color = SEM_COLORS[i % SEM_COLORS.length];
              return (
                <div
                  key={s.sem}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 12,
                      color,
                      fontWeight: 700,
                    }}
                  >
                    {s.gpa}
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: `${h}px`,
                      background: `linear-gradient(to top, ${color}, ${color}55)`,
                      borderRadius: "8px 8px 0 0",
                      boxShadow: `0 0 12px ${color}40`,
                      transition: "height 0.8s ease",
                    }}
                  />
                  <div
                    style={{
                      fontSize: 9,
                      color: "#3d3d5c",
                      fontWeight: 700,
                      textTransform: "uppercase",
                    }}
                  >
                    {s.sem.replace("Semester ", "S")}
                  </div>
                </div>
              );
            })}
        </div>
      </Card>

      {/* Grade distribution */}
      <Card style={{ padding: "18px 16px", marginBottom: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#3d3d5c",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 14,
          }}
        >
          Grade Distribution
        </div>
        {GRADES.map((g) => {
          const count = stats.gradeCounts[g];
          const total = Object.values(stats.gradeCounts).reduce((a, b) => a + b, 0);
          const pct = total ? (count / total) * 100 : 0;
          return (
            <div
              key={g}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: GRADE_BG[g],
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 800,
                  color: GRADE_COLOR[g],
                  flexShrink: 0,
                  fontFamily: "'Space Mono', monospace",
                  border: `1px solid ${GRADE_COLOR[g]}33`,
                }}
              >
                {g}
              </div>
              <div
                style={{
                  flex: 1,
                  background: "#0a0a14",
                  borderRadius: 6,
                  height: 6,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: GRADE_COLOR[g],
                    borderRadius: 6,
                    boxShadow: `0 0 8px ${GRADE_COLOR[g]}80`,
                    transition: "width 0.8s ease",
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 12,
                  color: "#3d3d5c",
                  width: 18,
                  textAlign: "right",
                }}
              >
                {count}
              </div>
            </div>
          );
        })}
      </Card>

      {/* Best / Lowest highlights */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {stats.highest && (
          <Card style={{ padding: 16 }}>
            <div
              style={{
                fontSize: 10,
                color: "#22c55e",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              🏆 Best
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#f1f5f9",
                lineHeight: 1.3,
                marginBottom: 6,
              }}
            >
              {stats.highest.name}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: "#22c55e",
              }}
            >
              {stats.highest.code}
            </div>
          </Card>
        )}
        {stats.lowest && (
          <Card style={{ padding: 16 }}>
            <div
              style={{
                fontSize: 10,
                color: "#f59e0b",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              📍 Lowest
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#f1f5f9",
                lineHeight: 1.3,
                marginBottom: 6,
              }}
            >
              {stats.lowest.name}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: "#f59e0b",
              }}
            >
              {stats.lowest.code}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
