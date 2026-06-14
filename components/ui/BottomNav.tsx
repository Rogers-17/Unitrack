"use client";

import type { Tab } from "@/lib/types";

const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: "dashboard", icon: "⬡", label: "Dashboard" },
  { id: "courses",   icon: "≡",  label: "Courses"   },
  { id: "semesters", icon: "⊞",  label: "Semesters" },
];

interface Props {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}

export default function BottomNav({ activeTab, onChange }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 390,
        maxWidth: "100vw",
        background: "rgba(8,8,16,0.95)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid #1a1a2a",
        display: "flex",
        justifyContent: "space-around",
        padding: "10px 0 24px",
        zIndex: 50,
      }}
    >
      {TABS.map((t) => {
        const active = activeTab === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
              padding: "10px 0",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: active ? "#818cf8" : "#3d3d5c",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              flex: 1,
              transition: "color 0.2s",
            }}
          >
            <span
              style={{
                fontSize: 22,
                lineHeight: 1,
                filter: active ? "drop-shadow(0 0 8px #818cf8)" : "none",
                transition: "filter 0.2s",
              }}
            >
              {t.icon}
            </span>
            <span>{t.label}</span>
            {active && (
              <div
                style={{
                  width: 24,
                  height: 2.5,
                  background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
                  borderRadius: 2,
                  marginTop: 1,
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
