import type { Grade } from "@/lib/types";
import { GRADE_COLOR, GRADE_BG } from "@/lib/constants";

interface Props {
  grade: Grade;
  size?: "sm" | "md" | "lg";
}

export default function GradeBadge({ grade, size = "md" }: Props) {
  const dims = { sm: 32, md: 44, lg: 52 };
  const fsize = { sm: 13, md: 17, lg: 20 };
  const d = dims[size];
  const fs = fsize[size];

  return (
    <div
      style={{
        width: d,
        height: d,
        borderRadius: size === "lg" ? 18 : 14,
        background: GRADE_BG[grade],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: fs,
        fontWeight: 800,
        color: GRADE_COLOR[grade],
        flexShrink: 0,
        fontFamily: "'Space Mono', monospace",
        border: `1px solid ${GRADE_COLOR[grade]}40`,
      }}
    >
      {grade}
    </div>
  );
}
