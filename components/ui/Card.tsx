import { CSSProperties, ReactNode } from "react";

interface Props {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, style, className, onClick }: Props) {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        background: "#0e0e1a",
        border: "1px solid #1e1e30",
        borderRadius: 18,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
