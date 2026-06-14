"use client";

import { useEffect, useState } from "react";

export default function StatusBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        padding: "16px 24px 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          color: "#3d3d5c",
        }}
      >
        {time}
      </span>
      <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
        {[1, 1, 1, 0.4].map((o, i) => (
          <div
            key={i}
            style={{
              width: 3,
              height: 8 + i * 2,
              background: `rgba(99,102,241,${o})`,
              borderRadius: 2,
            }}
          />
        ))}
        <div
          style={{
            width: 20,
            height: 10,
            borderRadius: 2,
            border: "1.5px solid #3d3d5c",
            position: "relative",
            marginLeft: 4,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 1,
              top: 1,
              bottom: 1,
              width: "75%",
              background: "#22c55e",
              borderRadius: 1,
            }}
          />
        </div>
      </div>
    </div>
  );
}
